import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { SurpriseStateService } from '../../services/surprise-state.service';

@Component({
  selector: 'app-photo-upload',
  templateUrl: './photo-upload.component.html',
  styleUrl: './photo-upload.component.scss',
})
export class PhotoUploadComponent {
  protected selectedFile: File | null = null;
  protected previewUrl: string | null = null;
  protected errorMessage = '';

  private readonly maxFileSize = 10 * 1024 * 1024;

  constructor(
    private readonly router: Router,
    private readonly surpriseState: SurpriseStateService,
  ) {
    this.previewUrl = this.surpriseState.uploadedPhotoUrl;
  }

  protected onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    this.errorMessage = '';

    if (!file) return;
    if (!file.type.startsWith('image/')) {
      this.errorMessage = 'Please choose an image file. ❤️';
      input.value = '';
      return;
    }
    if (file.size > this.maxFileSize) {
      this.errorMessage = 'That picture is a little too big. Try another one. ❤️';
      input.value = '';
      return;
    }

    this.surpriseState.clearPhoto();
    this.selectedFile = file;
    this.previewUrl = URL.createObjectURL(file);
    this.surpriseState.setPhoto(this.previewUrl);
    // Allow choosing the same photo again if Appu changes their mind.
    input.value = '';
  }

  protected continue(): void {
    if (!this.selectedFile && !this.previewUrl) return;
    void this.router.navigate(['/gift']);
  }

}
