import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';

//Components
import { DialogProjectsComponent } from '../dialogs/dialog-projects/dialog-projects.component';

// Interface
import { ProjectsInfo } from '../../interface/ProjectsInfo.interface';

// Enums
import { EDialogPanelClass } from '../../enum/EDialogPanelClass.enum';

// Material
import {MatDialogModule, MatDialog} from '@angular/material/dialog';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, MatDialogModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectsComponent {

   private dialog = inject(MatDialog);

  public arrayProjects = signal<ProjectsInfo[]>([
    {
      src: "assets/img/projects/lista-de-tarefas.png",
      alt: "To-Do List Project Image",
      title: "To-Do List",
      width: "100px",
      height: "51px",
      describe: "<p>Um projeto simples de lista de tarefas que permite aos usuários adicionar, editar e excluir tarefas.</p>",
      links: [
        {
          name: 'Conheça a lista',
          href: 'https://ivo-jose.github.io/to-do_list/'
        }
      ]
    }
  ]);

  public openDialog(data:ProjectsInfo) {
    this.dialog.open(DialogProjectsComponent, {
      data: data,
      panelClass: EDialogPanelClass.PROJECTS
    })
  }
}
