import { Component } from '@angular/core';

interface ProductMarginRow {
  id: string;
  name: string;
  category: string;
  store: string;
  supplier: string;
  quantity: number;
  purchasePrice: number;
  purchaseTotal: number;
  sellingPrice: number;
  salesTotal: number;
  margin: number;
  date: string;
}

interface SupplierPurchase {
  name: string;
  store: string;
  category: string;
  purchaseValue: number;
  quantity: number;
  products: number;
  lastPurchase: string;
  purchaseDate: string;
}

@Component({
  selector: 'app-salereports',
  templateUrl: './salereports.component.html',
  styleUrls: ['./salereports.component.css']
})
export class SalereportsComponent {
  readonly rangeOptions = ['Today', 'Yesterday', 'This Week', 'This Month', 'This Year', 'Custom Range'];
  readonly storeOptions = ['All Stores', 'Nagpur Store', 'Pune Store', 'Mumbai Store'];
  readonly categoryOptions = ['All Categories', 'Clothing', 'Footwear'];
  readonly reportOptions = [
    'Product Margin',
    'Category Margin',
    'Store Wise Margin',
    'Date Wise Margin',
    'Monthly Margin',
    'Wholesale Wise Purchase'
  ];

  readonly products: ProductMarginRow[] = [
    { id: 'product_003', name: 'Mens Shirts', category: 'Clothing', store: 'Nagpur Store', supplier: 'Nagpur Textiles', quantity: 12, purchasePrice: 350, purchaseTotal: 4200, sellingPrice: 500, salesTotal: 6000, margin: 1800, date: '2026-12-08' },
    { id: 'product_004', name: 'Mens Shirt', category: 'Clothing', store: 'Pune Store', supplier: 'Sagar Dresses', quantity: 8, purchasePrice: 900, purchaseTotal: 7200, sellingPrice: 1200, salesTotal: 9600, margin: 2400, date: '2026-12-07' },
    { id: 'product_005', name: 'Womens Saree', category: 'Clothing', store: 'Nagpur Store', supplier: 'Balaji Fashion', quantity: 5, purchasePrice: 600, purchaseTotal: 3000, sellingPrice: 1000, salesTotal: 5000, margin: 2000, date: '2026-12-06' },
    { id: 'product_006', name: 'Womens Daily Saree', category: 'Clothing', store: 'Mumbai Store', supplier: 'Sagar Dresses', quantity: 10, purchasePrice: 700, purchaseTotal: 7000, sellingPrice: 1200, salesTotal: 12000, margin: 5000, date: '2026-12-05' },
    { id: 'product_007', name: 'Boys Sports Shoes', category: 'Footwear', store: 'Pune Store', supplier: 'Shree Footwear Co.', quantity: 6, purchasePrice: 1200, purchaseTotal: 7200, sellingPrice: 1800, salesTotal: 10800, margin: 3600, date: '2026-12-04' },
    { id: 'product_008', name: 'Womens Sandals', category: 'Footwear', store: 'Nagpur Store', supplier: 'Shree Footwear Co.', quantity: 9, purchasePrice: 800, purchaseTotal: 7200, sellingPrice: 1300, salesTotal: 11700, margin: 4500, date: '2026-12-03' },
    { id: 'product_009', name: 'Cotton Kurta', category: 'Clothing', store: 'Mumbai Store', supplier: 'Nagpur Textiles', quantity: 7, purchasePrice: 500, purchaseTotal: 3500, sellingPrice: 900, salesTotal: 6300, margin: 2800, date: '2026-12-02' }
  ];

  readonly supplierPurchases: SupplierPurchase[] = [
    { name: 'Nagpur Textiles', store: 'Nagpur Store', category: 'Clothing', purchaseValue: 34000, quantity: 60, products: 8, lastPurchase: '08 Dec 2026', purchaseDate: '2026-12-08' },
    { name: 'Sagar Dresses', store: 'Pune Store', category: 'Clothing', purchaseValue: 22500, quantity: 42, products: 6, lastPurchase: '07 Dec 2026', purchaseDate: '2026-12-07' },
    { name: 'Shree Footwear Co.', store: 'Nagpur Store', category: 'Footwear', purchaseValue: 18000, quantity: 35, products: 5, lastPurchase: '06 Dec 2026', purchaseDate: '2026-12-06' },
    { name: 'Balaji Fashion', store: 'Mumbai Store', category: 'Clothing', purchaseValue: 14000, quantity: 27, products: 4, lastPurchase: '05 Dec 2026', purchaseDate: '2026-12-05' },
    { name: 'Jaipur Fabrics', store: 'Mumbai Store', category: 'Clothing', purchaseValue: 13000, quantity: 24, products: 4, lastPurchase: '04 Dec 2026', purchaseDate: '2026-12-04' },
    { name: 'Metro Footwear', store: 'Pune Store', category: 'Footwear', purchaseValue: 12000, quantity: 22, products: 3, lastPurchase: '03 Dec 2026', purchaseDate: '2026-12-03' },
    { name: 'Gujarat Garments', store: 'Nagpur Store', category: 'Clothing', purchaseValue: 11500, quantity: 20, products: 2, lastPurchase: '02 Dec 2026', purchaseDate: '2026-12-02' },
    { name: 'Delhi Traders', store: 'Pune Store', category: 'Clothing', purchaseValue: 10500, quantity: 19, products: 2, lastPurchase: '01 Dec 2026', purchaseDate: '2026-12-01' },
    { name: 'Royal Fashion', store: 'Mumbai Store', category: 'Footwear', purchaseValue: 10000, quantity: 17, products: 2, lastPurchase: '30 Nov 2026', purchaseDate: '2026-11-30' },
    { name: 'Other Suppliers', store: 'Pune Store', category: 'Footwear', purchaseValue: 10900, quantity: 12, products: 2, lastPurchase: '29 Nov 2026', purchaseDate: '2026-11-29' }
  ];

  readonly detailedPurchases: SupplierPurchase[] = [
    { name: 'Nagpur Textiles', store: 'Nagpur Store', category: 'Clothing', purchaseValue: 34000, quantity: 60, products: 8, lastPurchase: '08 Dec 2026', purchaseDate: '2026-12-08' },
    { name: 'Sagar Dresses', store: 'Pune Store', category: 'Clothing', purchaseValue: 22500, quantity: 42, products: 6, lastPurchase: '07 Dec 2026', purchaseDate: '2026-12-07' },
    { name: 'Shree Footwear Co.', store: 'Nagpur Store', category: 'Footwear', purchaseValue: 18000, quantity: 35, products: 5, lastPurchase: '06 Dec 2026', purchaseDate: '2026-12-06' },
    { name: 'Balaji Fashion', store: 'Mumbai Store', category: 'Clothing', purchaseValue: 14000, quantity: 27, products: 4, lastPurchase: '05 Dec 2026', purchaseDate: '2026-12-05' },
    { name: 'Jaipur Fabrics', store: 'Mumbai Store', category: 'Clothing', purchaseValue: 13000, quantity: 24, products: 4, lastPurchase: '04 Dec 2026', purchaseDate: '2026-12-04' },
    { name: 'Metro Footwear', store: 'Pune Store', category: 'Footwear', purchaseValue: 12000, quantity: 22, products: 3, lastPurchase: '03 Dec 2026', purchaseDate: '2026-12-03' },
    { name: 'Gujarat Garments', store: 'Nagpur Store', category: 'Clothing', purchaseValue: 11500, quantity: 20, products: 2, lastPurchase: '02 Dec 2026', purchaseDate: '2026-12-02' },
    { name: 'Delhi Traders', store: 'Pune Store', category: 'Clothing', purchaseValue: 10500, quantity: 19, products: 2, lastPurchase: '01 Dec 2026', purchaseDate: '2026-12-01' },
    { name: 'Royal Fashion', store: 'Mumbai Store', category: 'Footwear', purchaseValue: 10000, quantity: 17, products: 2, lastPurchase: '30 Nov 2026', purchaseDate: '2026-11-30' },
    { name: 'Other Suppliers', store: 'Pune Store', category: 'Footwear', purchaseValue: 10900, quantity: 12, products: 2, lastPurchase: '29 Nov 2026', purchaseDate: '2026-11-29' }
  ];

  selectedRange = 'Today';
  appliedRange = 'Today';
  selectedStore = 'All Stores';
  appliedStore = 'All Stores';
  selectedCategory = 'All Categories';
  appliedCategory = 'All Categories';
  selectedReport = 'Product Margin';
  showSales = true;
  showPurchase = true;
  showMargin = true;
  readonly pageSizeOptions = [5, 10, 20];
  readonly detailedPageSizeOptions = [5, 10, 20];
  readonly supplierPageSizeOptions = [5, 10, 20];
  pageSize = 5;
  currentPage = 1;
  detailedCurrentPage = 1;
  detailedPageSize = 5;
  supplierCurrentPage = 1;
  supplierPageSize = 5;
  readonly todayDate = this.formatDateInput(new Date());
  startDate = this.todayDate;
  endDate = this.todayDate;
  appliedStartDate = this.startDate;
  appliedEndDate = this.endDate;
  filterError = '';

  selectRange(range: string): void {
    this.selectedRange = range;
    this.filterError = '';
    if (range !== 'Custom Range') {
      this.applyFilters();
    }
  }

  toggleSeries(series: 'sales' | 'purchase' | 'margin'): void {
    if (series === 'sales') this.showSales = !this.showSales;
    if (series === 'purchase') this.showPurchase = !this.showPurchase;
    if (series === 'margin') this.showMargin = !this.showMargin;
  }

  applyFilters(): void {
    if (this.selectedRange === 'Custom Range') {
      if (!this.startDate || !this.endDate) {
        this.filterError = 'Select both start and end dates.';
        return;
      }
      if (this.startDate > this.endDate) {
        this.filterError = 'Start date must be before end date.';
        return;
      }
      if (this.startDate > this.todayDate || this.endDate > this.todayDate) {
        this.filterError = 'Dates cannot be after today.';
        return;
      }
    }

    this.appliedRange = this.selectedRange;
    this.appliedStore = this.selectedStore;
    this.appliedCategory = this.selectedCategory;
    this.appliedStartDate = this.startDate;
    this.appliedEndDate = this.endDate;
    this.filterError = '';
    this.currentPage = 1;
    this.detailedCurrentPage = 1;
    this.supplierCurrentPage = 1;
  }

  selectReport(report: string): void {
    this.selectedReport = report;
    this.currentPage = 1;
  }

  previousPage(): void {
    this.currentPage = Math.max(1, this.currentPage - 1);
  }

  nextPage(): void {
    this.currentPage = Math.min(this.totalPages, this.currentPage + 1);
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.reportRows.length / this.pageSize));
  }

  get pageOptions(): number[] {
    return Array.from({ length: this.totalPages }, (_, index) => index + 1);
  }

  get pageStart(): number {
    return this.reportRows.length ? (this.currentPage - 1) * this.pageSize + 1 : 0;
  }

  get pageEnd(): number {
    return Math.min(this.currentPage * this.pageSize, this.reportRows.length);
  }

  get pagedReportRows(): string[][] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.reportRows.slice(start, start + this.pageSize);
  }

  get filteredProducts(): ProductMarginRow[] {
    return this.products.filter(row =>
      (this.appliedStore === 'All Stores' || row.store === this.appliedStore) &&
      (this.appliedCategory === 'All Categories' || row.category === this.appliedCategory) &&
      (this.appliedRange !== 'Custom Range' || (row.date >= this.appliedStartDate && row.date <= this.appliedEndDate))
    );
  }

  get filteredSuppliers(): SupplierPurchase[] {
    return this.supplierPurchases.filter(row =>
      (this.appliedStore === 'All Stores' || row.store === this.appliedStore) &&
      (this.appliedCategory === 'All Categories' || row.category === this.appliedCategory) &&
      (this.appliedRange !== 'Custom Range' || (row.purchaseDate >= this.appliedStartDate && row.purchaseDate <= this.appliedEndDate))
    );
  }

  get pagedSuppliers(): SupplierPurchase[] {
    const start = (this.supplierCurrentPage - 1) * this.supplierPageSize;
    return this.filteredSuppliers.slice(start, start + this.supplierPageSize);
  }

  get supplierTotalPages(): number {
    return Math.max(1, Math.ceil(this.filteredSuppliers.length / this.supplierPageSize));
  }

  get supplierPageOptions(): number[] {
    return Array.from({ length: this.supplierTotalPages }, (_, index) => index + 1);
  }

  get supplierPageStart(): number {
    return this.filteredSuppliers.length ? (this.supplierCurrentPage - 1) * this.supplierPageSize + 1 : 0;
  }

  get supplierPageEnd(): number {
    return Math.min(this.supplierCurrentPage * this.supplierPageSize, this.filteredSuppliers.length);
  }

  previousSupplierPage(): void {
    this.supplierCurrentPage = Math.max(1, this.supplierCurrentPage - 1);
  }

  nextSupplierPage(): void {
    this.supplierCurrentPage = Math.min(this.supplierTotalPages, this.supplierCurrentPage + 1);
  }

  get filteredDetailedPurchases(): SupplierPurchase[] {
    return this.detailedPurchases.filter(row =>
      (this.appliedStore === 'All Stores' || row.store === this.appliedStore) &&
      (this.appliedCategory === 'All Categories' || row.category === this.appliedCategory) &&
      (this.appliedRange !== 'Custom Range' || (row.purchaseDate >= this.appliedStartDate && row.purchaseDate <= this.appliedEndDate))
    );
  }

  get pagedDetailedPurchases(): SupplierPurchase[] {
    const start = (this.detailedCurrentPage - 1) * this.detailedPageSize;
    return this.filteredDetailedPurchases.slice(start, start + this.detailedPageSize);
  }

  get detailedTotalPages(): number {
    return Math.max(1, Math.ceil(this.filteredDetailedPurchases.length / this.detailedPageSize));
  }

  get detailedPageOptions(): number[] {
    return Array.from({ length: this.detailedTotalPages }, (_, index) => index + 1);
  }

  get detailedPageStart(): number {
    return this.filteredDetailedPurchases.length ? (this.detailedCurrentPage - 1) * this.detailedPageSize + 1 : 0;
  }

  get detailedPageEnd(): number {
    return Math.min(this.detailedCurrentPage * this.detailedPageSize, this.filteredDetailedPurchases.length);
  }

  get detailedPurchaseTotal(): number {
    return this.filteredDetailedPurchases.reduce((sum, purchase) => sum + purchase.purchaseValue, 0);
  }

  get detailedProductTotal(): number {
    return this.filteredDetailedPurchases.reduce((sum, purchase) => sum + purchase.products, 0);
  }

  previousDetailedPage(): void {
    this.detailedCurrentPage = Math.max(1, this.detailedCurrentPage - 1);
  }

  nextDetailedPage(): void {
    this.detailedCurrentPage = Math.min(this.detailedTotalPages, this.detailedCurrentPage + 1);
  }

  get summary(): { orders: number; items: number; purchase: number; sales: number; margin: number; marginPercent: number } {
    const factor = this.periodFactor * this.filterRatio;
    const purchase = Math.round(156400 * factor);
    const sales = Math.round(219600 * factor);
    const margin = sales - purchase;
    return {
      orders: Math.round(126 * factor),
      items: Math.round(268 * factor),
      purchase,
      sales,
      margin,
      marginPercent: purchase ? margin / purchase * 100 : 0
    };
  }

  get marginDonutStyle(): string {
    const percentage = Math.min(100, Math.max(0, this.summary.marginPercent));
    return `conic-gradient(#2480e9 0 ${percentage}%, #ff7900 ${percentage}% 100%)`;
  }

  get reportHeaders(): string[] {
    switch (this.selectedReport) {
      case 'Category Margin':
        return ['#', 'Category', 'Products', 'Sold Qty', 'Purchase Total (₹)', 'Sales Total (₹)', 'Margin (₹)', 'Margin %'];
      case 'Store Wise Margin':
        return ['#', 'Store', 'Products', 'Sold Qty', 'Purchase Total (₹)', 'Sales Total (₹)', 'Margin (₹)', 'Margin %'];
      case 'Date Wise Margin':
        return ['#', 'Date', 'Products', 'Sold Qty', 'Purchase Total (₹)', 'Sales Total (₹)', 'Margin (₹)', 'Margin %'];
      case 'Monthly Margin':
        return ['#', 'Month', 'Products', 'Sold Qty', 'Purchase Total (₹)', 'Sales Total (₹)', 'Margin (₹)', 'Margin %'];
      case 'Wholesale Wise Purchase':
        return ['#', 'Wholesale / Supplier', 'Purchase Value (₹)', 'Qty (Units)', 'Products', 'Last Purchase'];
      default:
        return ['#', 'Product ID', 'Product Name', 'Category', 'Sold Qty', 'Purchase Price (₹)', 'Purchase Total (₹)', 'Sell Price (₹)', 'Sales Total (₹)', 'Margin (₹)', 'Margin %'];
    }
  }

  get reportRows(): string[][] {
    const rows = this.filteredProducts;
    switch (this.selectedReport) {
      case 'Category Margin':
        return this.groupProducts(rows, row => row.category).map((group, index) => [
          String(index + 1), group.label, String(group.rows.length), String(this.sum(group.rows, 'quantity')),
          this.money(this.sum(group.rows, 'purchaseTotal')), this.money(this.sum(group.rows, 'salesTotal')),
          this.money(this.sum(group.rows, 'margin')), this.percent(this.sum(group.rows, 'margin'), this.sum(group.rows, 'purchaseTotal'))
        ]);
      case 'Store Wise Margin':
        return this.groupProducts(rows, row => row.store).map((group, index) => [
          String(index + 1), group.label, String(group.rows.length), String(this.sum(group.rows, 'quantity')),
          this.money(this.sum(group.rows, 'purchaseTotal')), this.money(this.sum(group.rows, 'salesTotal')),
          this.money(this.sum(group.rows, 'margin')), this.percent(this.sum(group.rows, 'margin'), this.sum(group.rows, 'purchaseTotal'))
        ]);
      case 'Date Wise Margin':
        return this.groupProducts(rows, row => row.date).map((group, index) => [
          String(index + 1), this.formatDate(group.label), String(group.rows.length), String(this.sum(group.rows, 'quantity')),
          this.money(this.sum(group.rows, 'purchaseTotal')), this.money(this.sum(group.rows, 'salesTotal')),
          this.money(this.sum(group.rows, 'margin')), this.percent(this.sum(group.rows, 'margin'), this.sum(group.rows, 'purchaseTotal'))
        ]);
      case 'Monthly Margin':
        return this.groupProducts(rows, row => row.date.slice(0, 7)).map((group, index) => [
          String(index + 1), this.formatMonth(group.label), String(group.rows.length), String(this.sum(group.rows, 'quantity')),
          this.money(this.sum(group.rows, 'purchaseTotal')), this.money(this.sum(group.rows, 'salesTotal')),
          this.money(this.sum(group.rows, 'margin')), this.percent(this.sum(group.rows, 'margin'), this.sum(group.rows, 'purchaseTotal'))
        ]);
      case 'Wholesale Wise Purchase':
        return this.filteredSuppliers.map((supplier, index) => [
          String(index + 1), supplier.name, this.money(supplier.purchaseValue), String(supplier.quantity),
          String(supplier.products), supplier.lastPurchase
        ]);
      default:
        return rows.map((row, index) => [
          String(index + 1), row.id, row.name, row.category, String(row.quantity), this.money(row.purchasePrice),
          this.money(row.purchaseTotal), this.money(row.sellingPrice), this.money(row.salesTotal),
          this.money(row.margin), this.percent(row.margin, row.purchaseTotal)
        ]);
    }
  }

  get reportFooter(): string[] {
    const rows = this.filteredProducts;
    const quantity = this.sum(rows, 'quantity');
    const purchase = this.sum(rows, 'purchaseTotal');
    const sales = this.sum(rows, 'salesTotal');
    const margin = this.sum(rows, 'margin');
    switch (this.selectedReport) {
      case 'Category Margin':
      case 'Store Wise Margin':
      case 'Date Wise Margin':
      case 'Monthly Margin':
        return ['Total', '', String(rows.length), String(quantity), this.money(purchase), this.money(sales), this.money(margin), this.percent(margin, purchase)];
      case 'Wholesale Wise Purchase':
        return [
          'Total', '', this.money(this.filteredSuppliers.reduce((sum, supplier) => sum + supplier.purchaseValue, 0)),
          String(this.filteredSuppliers.reduce((sum, supplier) => sum + supplier.quantity, 0)),
          String(this.filteredSuppliers.reduce((sum, supplier) => sum + supplier.products, 0)), ''
        ];
      default:
        return ['Total', '', '', '', String(quantity), '', this.money(purchase), '', this.money(sales), this.money(margin), this.percent(margin, purchase)];
    }
  }

  get supplierPurchaseTotal(): number {
    return this.filteredSuppliers.reduce((sum, supplier) => sum + supplier.purchaseValue, 0);
  }

  get supplierQuantityTotal(): number {
    return this.filteredSuppliers.reduce((sum, supplier) => sum + supplier.quantity, 0);
  }

  get supplierProductTotal(): number {
    return this.filteredSuppliers.reduce((sum, supplier) => sum + supplier.products, 0);
  }

  get trendLabels(): string[] {
    switch (this.appliedRange) {
      case 'Today':
      case 'Yesterday':
        return ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '23:00'];
      case 'This Week':
        return ['02 Dec', '03 Dec', '04 Dec', '05 Dec', '06 Dec', '07 Dec', '08 Dec'];
      case 'This Month':
        return ['01 Dec', '05 Dec', '10 Dec', '15 Dec', '20 Dec', '25 Dec', '30 Dec'];
      case 'This Year':
        return ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov', 'Dec'];
      case 'Custom Range':
        return this.customDateLabels;
      default:
        return [];
    }
  }

  get salesPoints(): Array<{ x: number; y: number }> {
    return this.pointsFor(this.salesTrend);
  }

  get purchasePoints(): Array<{ x: number; y: number }> {
    return this.pointsFor(this.purchaseTrend);
  }

  get salesPolyline(): string {
    return this.salesPoints.map(point => `${point.x},${point.y}`).join(' ');
  }

  get purchasePolyline(): string {
    return this.purchasePoints.map(point => `${point.x},${point.y}`).join(' ');
  }

  get chartBars(): Array<{ x: number; y: number; height: number }> {
    return this.marginTrend.map((value, index) => ({
      x: 18 + index * 54,
      height: value * this.filterRatio * 55,
      y: 142 - value * this.filterRatio * 55
    }));
  }

  private get salesTrend(): number[] {
    switch (this.appliedRange) {
      case 'Yesterday': return [0.48, 0.61, 0.57, 0.72, 0.69, 0.8, 0.93];
      case 'This Month': return [0.35, 0.42, 0.55, 0.49, 0.63, 0.79, 1];
      case 'This Year': return [0.38, 0.46, 0.54, 0.62, 0.58, 0.79, 1];
      case 'Custom Range': return [0.42, 0.52, 0.49, 0.67, 0.62, 0.81, 0.96];
      default: return [0.55, 0.65, 0.63, 0.75, 0.66, 0.85, 1];
    }
  }

  private get purchaseTrend(): number[] {
    switch (this.appliedRange) {
      case 'Yesterday': return [0.42, 0.51, 0.5, 0.56, 0.52, 0.62, 0.7];
      case 'This Month': return [0.31, 0.4, 0.45, 0.52, 0.55, 0.61, 0.75];
      case 'This Year': return [0.33, 0.39, 0.48, 0.5, 0.58, 0.68, 0.77];
      case 'Custom Range': return [0.34, 0.43, 0.47, 0.55, 0.51, 0.64, 0.73];
      default: return [0.46, 0.52, 0.51, 0.59, 0.53, 0.66, 0.72];
    }
  }

  private get marginTrend(): number[] {
    return this.salesTrend.map((sales, index) => Math.max(0.18, (sales - this.purchaseTrend[index]) * 2.5));
  }

  get yAxisLabels(): string[] {
    const maximum = this.appliedRange === 'This Year' ? 250000 * 290
      : this.appliedRange === 'This Month' ? 250000 * 24
      : this.appliedRange === 'This Week' ? 250000 * 5.8
      : this.appliedRange === 'Yesterday' ? 250000 * 0.92
      : this.appliedRange === 'Custom Range' ? 250000 * this.periodFactor
      : 250000;
    return [maximum, maximum * 0.8, maximum * 0.6, maximum * 0.4, maximum * 0.2, 0].map(value => this.compactMoney(value));
  }

  exportReport(): void {
    const rows = [this.reportHeaders, ...this.reportRows, this.reportFooter];
    const csv = '\ufeff' + rows.map(row => row.map(value => `"${value.replace(/"/g, '""')}"`).join(',')).join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `profit-margin-${this.selectedReport.toLowerCase().replace(/ /g, '-')}.csv`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  }

  private get periodFactor(): number {
    switch (this.appliedRange) {
      case 'Yesterday': return 0.92;
      case 'This Week': return 5.8;
      case 'This Month': return 24;
      case 'This Year': return 290;
      case 'Custom Range': return Math.max(1, this.daysBetween(this.appliedStartDate, this.appliedEndDate) + 1);
      default: return 1;
    }
  }

  private get filterRatio(): number {
    const total = this.products.reduce((sum, row) => sum + row.salesTotal, 0);
    return total
      ? this.filteredProducts.reduce((sum, row) => sum + row.salesTotal, 0) / total
      : 0;
  }

  private get customDateLabels(): string[] {
    const start = this.parseDate(this.appliedStartDate);
    const end = this.parseDate(this.appliedEndDate);
    const span = Math.max(0, end.getTime() - start.getTime());
    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(start.getTime() + span * index / 6);
      return `${String(date.getDate()).padStart(2, '0')} ${date.toLocaleString('en', { month: 'short' })}`;
    });
  }

  private pointsFor(values: number[]): Array<{ x: number; y: number }> {
    const ceiling = Math.max(...values);
    return values.map((value, index) => ({
      x: 18 + index * 56,
      y: 142 - (value / ceiling) * this.filterRatio * 112
    }));
  }

  private groupProducts(
    rows: ProductMarginRow[],
    groupBy: (row: ProductMarginRow) => string
  ): Array<{ label: string; rows: ProductMarginRow[] }> {
    const groups = new Map<string, ProductMarginRow[]>();
    rows.forEach(row => {
      const key = groupBy(row);
      const group = groups.get(key) || [];
      group.push(row);
      groups.set(key, group);
    });
    return Array.from(groups.entries()).map(([label, groupedRows]) => ({ label, rows: groupedRows }));
  }

  private sum(rows: ProductMarginRow[], key: 'quantity' | 'purchaseTotal' | 'salesTotal' | 'margin'): number {
    return rows.reduce((total, row) => total + row[key], 0);
  }

  private money(value: number): string {
    return value.toLocaleString('en-IN', { maximumFractionDigits: 2 });
  }

  private percent(numerator: number, denominator: number): string {
    return denominator ? `${(numerator / denominator * 100).toFixed(2)}%` : '0.00%';
  }

  private compactMoney(value: number): string {
    if (value >= 10000000) return `${(value / 10000000).toFixed(0)}Cr`;
    if (value >= 100000) return `${(value / 100000).toFixed(0)}L`;
    if (value >= 1000) return `${(value / 1000).toFixed(0)}K`;
    return String(Math.round(value));
  }

  private formatDate(value: string): string {
    return this.parseDate(value).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  private formatDateInput(value: Date): string {
    const year = value.getFullYear();
    const month = String(value.getMonth() + 1).padStart(2, '0');
    const day = String(value.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  private formatMonth(value: string): string {
    return this.parseDate(`${value}-01`).toLocaleDateString('en', { month: 'short', year: 'numeric' });
  }

  private parseDate(value: string): Date {
    const [year, month, day] = value.split('-').map(Number);
    return new Date(year, month - 1, day);
  }

  private daysBetween(start: string, end: string): number {
    return Math.round((this.parseDate(end).getTime() - this.parseDate(start).getTime()) / 86400000);
  }
}
