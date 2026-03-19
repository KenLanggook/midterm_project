import { Injectable } from '@angular/core';
import { Supplier } from '../models/supplier.interface';

@Injectable({
  providedIn: 'root'
})
export class SupplierService {

  private suppliers: Supplier[] = [
    {
      id: 1,
      supplierName: 'Endfield Industries',
      location: 'Valley IV',
      email: 'Perlica@mail.com',
      contactPerson: 'Perlica',
      phone: '09123456789',
      productsSupplied: ['Valley IV Batteries', 'Originum']
    },
    {
      id: 2,
      supplierName: 'Wuling Industries',
      location: 'Wuling',
      email: 'Tangtang@mail.com',
      contactPerson: 'Tangtang',
      phone: '099999999',
      productsSupplied: ['Wuling Batteries', 'Jingcao Juice']
    },
    {
      id: 3,
      supplierName: 'TechSupplier',
      location: 'Metro City',
      email: 'sales@techsupplier.com',
      contactPerson: 'Alex Reyes',
      phone: '09171234567',
      productsSupplied: ['Gaming Laptop', 'Laptop Stand']
    },
    {
      id: 4,
      supplierName: 'AccessoryWorld',
      location: 'Downtown Hub',
      email: 'support@accessoryworld.com',
      contactPerson: 'Jamie Cruz',
      phone: '09281234567',
      productsSupplied: ['Wireless Mouse', 'Mechanical Keyboard', 'USB-C Hub', 'Mouse Pad']
    },
    {
      id: 5,
      supplierName: 'ScreenHub',
      location: 'Tech Park',
      email: 'info@screenhub.com',
      contactPerson: 'Marco Tan',
      phone: '09391234567',
      productsSupplied: ['Monitor 24"', 'Webcam HD']
    },
    {
      id: 6,
      supplierName: 'StorageCenter',
      location: 'Warehouse District',
      email: 'orders@storagecenter.com',
      contactPerson: 'Lara Chua',
      phone: '09451234567',
      productsSupplied: ['External SSD']
    },
    {
      id: 7,
      supplierName: 'AudioWorld',
      location: 'Sound Avenue',
      email: 'hello@audioworld.com',
      contactPerson: 'Paolo Santos',
      phone: '09561234567',
      productsSupplied: ['Headset']
    },
    {
      id: 8,
      supplierName: 'Gadget Corner',
      location: 'Mall Plaza',
      email: 'contact@gadgetcorner.com',
      contactPerson: 'Rina Lopez',
      phone: '09671234567',
      productsSupplied: ['USB-C Hub', 'Webcam HD']
    },
    {
      id: 9,
      supplierName: 'Office Essentials Co.',
      location: 'Business District',
      email: 'sales@officeessentials.com',
      contactPerson: 'Carlo Dizon',
      phone: '09781234567',
      productsSupplied: ['Mouse Pad', 'Laptop Stand']
    },
    {
      id: 10,
      supplierName: 'Digital Depot',
      location: 'Tech Strip',
      email: 'info@digitaldepot.com',
      contactPerson: 'Nina Gomez',
      phone: '09891234567',
      productsSupplied: ['Gaming Laptop', 'External SSD']
    }
  ];

  getSuppliers(): Supplier[] {
    return this.suppliers;
  }

  getSupplierById(id: number): Supplier | undefined {
    return this.suppliers.find(s => s.id == id);
  }

  updateSupplier(updated: Supplier) {
    const index = this.suppliers.findIndex(s => s.id == updated.id);
    if (index !== -1) {
      this.suppliers[index] = updated;
    }
  }
}