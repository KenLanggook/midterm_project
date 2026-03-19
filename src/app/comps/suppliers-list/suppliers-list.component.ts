import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Supplier } from '../../models/supplier.interface';
import { SupplierService } from '../../services/supplier.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-suppliers-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './suppliers-list.component.html'
})
export class SuppliersListComponent implements OnInit {

  suppliers: Supplier[] = [];
  searchTerm = '';

  constructor(
    private supplierService: SupplierService,
    private router: Router
  ) {}

  ngOnInit() {
    this.suppliers = this.supplierService.getSuppliers();
  }

  get filteredSuppliers(): Supplier[] {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) return this.suppliers;

    return this.suppliers.filter(s =>
      s.supplierName.toLowerCase().includes(term) ||
      s.contactPerson.toLowerCase().includes(term) ||
      s.location.toLowerCase().includes(term)
    );
  }

  viewSupplierDetails(id: number) {
    this.router.navigate(['/suppliers', id], { queryParams: { edit: false } });
  }

  editSupplier(id: number) {
    this.router.navigate(['/suppliers', id], { queryParams: { edit: true } });
  }
}