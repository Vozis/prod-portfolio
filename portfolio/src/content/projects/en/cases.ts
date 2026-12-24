import { ProjectCase } from '@/store/project-cases.data';
export const englishCases: Record<string, ProjectCase[]> = {
  igaming: [
    {title:'Batch analytics ingestion',task:'Gaming and other platform services need to deliver analytics data to ClickHouse.',solution:'I worked on a separate service that consumes NATS JetStream events, batches records by table and requests redelivery if processing fails.',flowLabel:'Analytics data flow',flow:['Platform services','NATS JetStream','ClickHouse Insert Service','ClickHouse']},
    {title:'Go games and gRPC',task:'Original games run as separate services and need to communicate with the platform.',solution:'I worked on Go game services and their integration through backend gRPC clients, connecting game operations with users, balances and history.',flowLabel:'Game service communication',flow:['Client','Platform backend','gRPC','Go game services']},
    {title:'A separate domain service',task:'One of the platform modules needs to evolve independently of the main backend.',solution:'A NestJS service integrates an external provider and exchanges events with the main application via NATS. It handles settlement, refunds and rollback and marked the beginning of the move to microservices.',flowLabel:'Service integration',flow:['External provider','Domain service','NATS','Platform backend']},
  ],
  recompro: [
    {title:'Document generation',task:'Documents need to be generated from related company, property and premises data.',solution:'I worked on document workflows using DOCX templates and platform data, including companies, properties, premises and meters, with files and PDF support.',flowLabel:'Document generation flow',flow:['Platform data','Document template','Generate DOCX','Document and PDF']},
    {title:'Custom email',task:'Mailboxes and messages need to be available inside the platform.',solution:'A custom mail server was built from scratch with a Python and Flask API, Postfix and Dovecot. The platform supports mailboxes, messages, attachments, drafts and contacts.',flowLabel:'Email flow',flow:['Recompro','Mail API','Postfix and Dovecot','Mailboxes']},
    {title:'DevOps and recovery',task:'The application and associated services need deployment, maintenance and recovery.',solution:'I am fully responsible for DevOps. The infrastructure uses Docker and PM2; mail server backups include messages, database and configuration for recovery on another machine.',flowLabel:'Mail server backup',flow:['Mail server','Backup','Recovery server']},
  ],
};
