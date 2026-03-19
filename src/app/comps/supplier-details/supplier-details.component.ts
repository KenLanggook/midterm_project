import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SupplierService } from '../../services/supplier.service';
import { Supplier } from '../../models/supplier.interface';

@Component({
  selector: 'app-supplier-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './supplier-details.component.html'
})
export class SupplierDetailsComponent implements OnInit {

  supplier: Supplier | undefined;
  isEditing = false;
  saved = false;
  errorMessage = '';
  private originalSupplier: Supplier | undefined;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private supplierService: SupplierService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const supplier = this.supplierService.getSupplierById(id);
    if (!supplier) {
      this.router.navigate(['/suppliers']);
      return;
    }

    this.supplier = { ...supplier };
    this.originalSupplier = { ...supplier };
    this.isEditing = this.route.snapshot.queryParamMap.get('edit') === 'true';
  }

  startEdit(): void {
    if (!this.supplier) return;
    this.originalSupplier = { ...this.supplier };
    this.isEditing = true;
    this.errorMessage = '';
  }

  cancelEdit(): void {
    if (!this.originalSupplier) {
      this.isEditing = false;
      return;
    }
    this.supplier = { ...this.originalSupplier };
    this.isEditing = false;
    this.errorMessage = '';
  }

  saveChanges(): void {
    if (!this.supplier) {
      this.errorMessage = 'Supplier not found. Cannot save changes.';
      return;
    }
    this.supplierService.updateSupplier(this.supplier);
    this.saved = true;
    this.errorMessage = '';
    this.isEditing = false;
    setTimeout(() => { this.saved = false; }, 2500);
  }

  goBack() {
    this.router.navigate(['/suppliers']);
  }
}