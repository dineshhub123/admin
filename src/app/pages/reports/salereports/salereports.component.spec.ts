import { CommonModule } from '@angular/common';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';

import { SalereportsComponent } from './salereports.component';

describe('SalereportsComponent', () => {
  let component: SalereportsComponent;
  let fixture: ComponentFixture<SalereportsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SalereportsComponent],
      imports: [CommonModule, FormsModule],
      schemas: [NO_ERRORS_SCHEMA]
    });
    fixture = TestBed.createComponent(SalereportsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows only Waraseoni Store and filters report data to that store', () => {
    expect(component.storeOptions).toEqual(['All Stores', 'Waraseoni Store']);

    component.selectedStore = 'Waraseoni Store';
    component.applyFilters();

    expect(component.filteredProducts.length).toBe(7);
    expect(component.filteredSuppliers.length).toBe(5);
    expect(component.filteredDetailedPurchases.length).toBe(5);
  });

  it('uses the requested supplier names and includes combined rows in category filters', () => {
    expect(component.filteredSuppliers.map(row => row.name)).toEqual([
      'India Chappal Nagpur',
      'Nagpur Hosiery',
      'Gurudev Saree',
      'Rout Imitation',
      'Shubham Dresses'
    ]);

    component.selectedCategory = 'Footwear';
    component.applyFilters();

    expect(component.filteredSuppliers.map(row => row.name)).toEqual([
      'Nagpur Hosiery',
      'Gurudev Saree',
      'Shubham Dresses'
    ]);
  });

  it('includes all filtered rows when preparing the report for print', () => {
    component.isPrinting = true;

    expect(component.pagedReportRows.length).toBe(component.reportRows.length);
    expect(component.pagedSuppliers.length).toBe(component.filteredSuppliers.length);
    expect(component.pagedDetailedPurchases.length).toBe(component.filteredDetailedPurchases.length);
    expect(component.detailedPageStart).toBe(1);
  });

  it('filters dummy products by a custom date range', () => {
    component.selectRange('Custom Range');
    component.startDate = '2026-12-02';
    component.endDate = '2026-12-04';
    component.applyFilters();

    expect(component.filteredProducts.map(row => row.id)).toEqual([
      'product_007',
      'product_008',
      'product_009'
    ]);
  });

  it('updates chart labels and report columns when selecting periods and tabs', () => {
    component.selectRange('Today');
    expect(component.trendLabels).toEqual(['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '23:00']);
    component.selectRange('Yesterday');
    expect(component.trendLabels).toEqual(['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '23:00']);

    component.selectRange('This Month');
    component.selectedReport = 'Category Margin';

    expect(component.trendLabels).toEqual(['01 Dec', '05 Dec', '10 Dec', '15 Dec', '20 Dec', '25 Dec', '30 Dec']);
    expect(component.reportHeaders[1]).toBe('Category');
    expect(component.reportRows.map(row => row[1])).toEqual(['Clothing', 'Footwear']);
  });

  it('paginates report rows and resets to the first page when the report changes', () => {
    expect(component.pagedReportRows.length).toBe(5);
    component.nextPage();
    expect(component.currentPage).toBe(2);
    expect(component.pageStart).toBe(6);
    expect(component.pagedReportRows.length).toBe(2);

    component.selectReport('Category Margin');
    expect(component.currentPage).toBe(1);
    expect(component.pageEnd).toBe(2);
  });

  it('paginates wholesale purchase records without changing their totals', () => {
    component.detailedPageSize = 3;
    expect(component.filteredDetailedPurchases.length).toBe(5);
    expect(component.pagedDetailedPurchases.length).toBe(3);
    expect(component.detailedTotalPages).toBe(2);

    component.nextDetailedPage();

    expect(component.detailedCurrentPage).toBe(2);
    expect(component.pagedDetailedPurchases.length).toBe(2);
    expect(component.detailedPurchaseTotal).toBe(156400);
    expect(component.detailedProductTotal).toBe(38);
  });

  it('paginates the supplier summary and keeps its totals consistent', () => {
    component.supplierPageSize = 3;
    expect(component.filteredSuppliers.length).toBe(5);
    expect(component.pagedSuppliers.length).toBe(3);
    expect(component.supplierTotalPages).toBe(2);
    expect(component.supplierPurchaseTotal).toBe(156400);
    expect(component.supplierQuantityTotal).toBe(278);
    expect(component.supplierProductTotal).toBe(38);

    component.nextSupplierPage();

    expect(component.supplierCurrentPage).toBe(2);
    expect(component.supplierPageStart).toBe(4);
  });
});
