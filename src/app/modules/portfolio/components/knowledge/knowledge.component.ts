import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

// Interface
import { KnowledgeItem } from '../../interface/knowledge.interface';

@Component({
  selector: 'app-knowledge',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './knowledge.component.html',
  styleUrl: './knowledge.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class KnowledgeComponent {

  public arrayKnowledge = signal<KnowledgeItem[]>([
    {
      src: 'assets/icons/knowledge/icons8-java-48.svg',
      alt:  'Java knowledge icon'
    },
    {
      src: 'assets/icons/knowledge/icons8-spring-boot-48.svg',
      alt:  'Spring Boot knowledge icon'
    },
    {
      src: 'assets/icons/knowledge/html-5-svgrepo-com.svg',
      alt:  'HTML 5 knowledge icon'
    },
    {
      src: 'assets/icons/knowledge/css-3-svgrepo-com.svg',
      alt:  'CSS 3 knowledge icon'
    },
    {
      src: 'assets/icons/knowledge/icons8-sass-48.svg',
      alt:  'Sass knowledge icon'
    },
    {
      src: 'assets/icons/knowledge/bootstrap-svgrepo-com.svg',
      alt:  'Bootstrap knowledge icon'
    },
    {
      src: 'assets/icons/knowledge/icons8-angularjs-50.svg',
      alt:  'Angular knowledge icon'
    },
    {
      src: 'assets/icons/knowledge/icons8-javascript-50.svg',
      alt:  'JavaScript knowledge icon'
    },
    {
      src: 'assets/icons/knowledge/icons8-typescript-48.svg',
      alt:  'TypeScript knowledge icon'
    },
    {
      src: 'assets/icons/knowledge/icons8-mysql-48.svg',
      alt:  'MySQL knowledge icon'
    },
    {
      src: 'assets/icons/knowledge/mongo-svgrepo-com.svg',
      alt:  'MongoDB knowledge icon'
    },
    {
      src: 'assets/icons/knowledge/rabbitmq-svgrepo-com.svg',
      alt:  'RabbitMQ knowledge icon'
    },
    {
      src: 'assets/icons/knowledge/linux-svgrepo-com.svg',
      alt:  'Linux knowledge icon'
    },
    {
      src: 'assets/icons/knowledge/docker-svgrepo-com.svg',
      alt:  'Docker knowledge icon'
    },
    {
      src: 'assets/icons/knowledge/git-svgrepo-com.svg',
      alt:  'Git knowledge icon'
    }
  ]);
}
