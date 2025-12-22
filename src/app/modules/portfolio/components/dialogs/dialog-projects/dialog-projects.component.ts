import { ChangeDetectionStrategy, Component, Inject, OnInit, signal } from '@angular/core';

//Interface
import { ProjectsInfo } from '../../../interface/ProjectsInfo.interface';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-dialog-projects',
  standalone: true,
  imports: [MatDialogModule],
  templateUrl: './dialog-projects.component.html',
  styleUrl: './dialog-projects.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DialogProjectsComponent implements OnInit{

  constructor(
    private _dialogRef: MatDialogRef<DialogProjectsComponent>,
    @Inject(MAT_DIALOG_DATA) private _data: ProjectsInfo
  ) {}
  ngOnInit(): void {
    this.getData.set(this._data);
  }

  public getData = signal<ProjectsInfo | null>(null);

  public closeModal() {
    return this._dialogRef.close();
  }
}
