import { Component, ViewChild } from '@angular/core';
import { ApiService } from 'src/app/api.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
@Component({
  selector: 'app-return-order',
  templateUrl: './return-order.component.html',
  styleUrls: ['./return-order.component.css']
})
export class ReturnOrderComponent {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  private refundRequestsInProgress = new Set<number>();
  displayedColumns: string[] = [
    'index',
    'return_id',
    'customer_name',
    'order_id',
    'product_id',
    'product_name',
    'reason',
    'return_type',
    'created_at',
    'refund_amount',
    'status',
    'action'
  ];

  dataSource = new MatTableDataSource<any>([]);

  constructor(private apiService: ApiService) { }
  ngOnInit() {
    this.allReturnOrderData();
    this.dataSource.paginator = this.paginator;
    this.paginator.pageSize = 5;
  }

  allReturnOrderData() {
    this.apiService.getReturnOrderData().subscribe((res: any) => {
      this.dataSource.data = res.data || [];
      this.dataSource.paginator = this.paginator;
      console.log("return data", res)
    })
  }
  approve(id: number) {
    console.log('Approve', id);
    this.apiService.upadateReturnStatus(id, 'Approved').subscribe(() => {
      this.apiService.assignPickup(id).subscribe(() => {
        this.allReturnOrderData();
      })
    })

  }

  reject(id: number) {
    console.log('Reject', id);
    // call reject API here
    this.apiService.upadateReturnStatus(id, 'Rejected').subscribe(() => {
      this.allReturnOrderData();
    })

  }

  markPicked(id: number) {
    this.apiService.markPickupComplete(id).subscribe(() => {
      this.allReturnOrderData();
    })
  }

processRefund(id: number) {

  if (this.refundRequestsInProgress.has(id)) {
    return;
  }

  if (!confirm('Are you sure you want to initiate this refund?')) {
    return;
  }

  this.refundRequestsInProgress.add(id);

  this.apiService.completeRefund(id).subscribe({

    next: (res: any) => {

      if (res && res.status) {

        const refundStatus = res.data?.refund_status || 'processing';
        const refundId = res.data?.refund_id || '';
        const returnOrder = this.dataSource.data.find((item: any) => String(item.return_id) === String(id));

        if (returnOrder) {
          returnOrder.refund_status = refundStatus;
          this.dataSource.data = [...this.dataSource.data];
        }

        alert(
          `Refund request accepted.\n` +
          `Refund ID: ${refundId}\n` +
          `Status: ${refundStatus}`
        );

      } else {

        alert(
          res?.message ||
          'Refund request could not be completed.'
        );
      }

      this.refundRequestsInProgress.delete(id);
    },

    error: (err: any) => {

      console.error('Return refund request:', err);

      alert(
        err.error?.message ||
        'Refund result is uncertain. Check Razorpay Dashboard before retrying.'
      );

      this.refundRequestsInProgress.delete(id);
    }
  });
}


  isRefundProcessing(id: number): boolean {
    return this.refundRequestsInProgress.has(id);
  }

  shippingReplacement(id: number){
        this.apiService.shipReplacement(id).subscribe(() => {
      this.allReturnOrderData();
    })

  }

  markReplaceDelivery(id: number) {
    // call refund api here 
    this.apiService.completeReplacement(id).subscribe(() => {
      this.allReturnOrderData();
    })
  }

}





