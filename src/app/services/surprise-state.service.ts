import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SurpriseStateService {
  uploadedPhotoUrl: string | null = null;
  generatedCaricatureUrl: string | null = null;

  setPhoto(url: string): void {
    this.clearPhoto();
    this.uploadedPhotoUrl = url;
  }

  clearPhoto(): void {
    if (this.uploadedPhotoUrl) URL.revokeObjectURL(this.uploadedPhotoUrl);
    this.uploadedPhotoUrl = null;
    this.generatedCaricatureUrl = null;
  }

  reset(): void {
    this.clearPhoto();
  }
}
