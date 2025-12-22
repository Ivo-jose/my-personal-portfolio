import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Experience } from '../../interface/Experience.interface';

@Component({
  selector: 'app-experiences',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experiences.component.html',
  styleUrl: './experiences.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExperiencesComponent {

  public arrayExperiences = signal<Experience[]>([
    {
      summary: {
        strong: "Analista Jr.",
        p: "OPAH IT | Abr 2025 - Jul 2025"
      },
      text: "<p>Durante esse período, atuei analisando a coerência dos dados recebidos inputá-los através de um script que manipulava uma GUI que gerenciava o banco de dados e os persistia.</p>"
    },
    {
      summary: {
        strong: "Desenvolvedor Full Stack",
        p: "PLOURADOR - TECNOLOGIAS INFORMACAO LDA - Bright City. | Mar 2024 - Jan 2025"
      },
      text: "<p>Atuei no desenvolvimento de novas funcionalidades e na correção de bugs,utilizando Java, JavaScript, React, MongoDB, Keycloak e Python. Participei da criação de soluções escaláveis, integração com sistemas de autenticação e autorização, além de otimizar processos e garantir a estabilidade das aplicações. Trabalhei em colaboração com diferentes equipes para entregar produtos robustos e de alta qualidade.</p>"
    }
  ])
}
