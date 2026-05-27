import { Component, signal } from '@angular/core';

type TicketStatus =
    | 'new'
    | 'in-progress'
    | 'resolved'
    | 'closed';
    // | 'escalated'; 1.

interface Ticket {
    id: number;
    title: string;
    customer: string;
    status: TicketStatus;
}

@Component({
    selector: 'app-tickets',
    templateUrl: './tickets.html',
    styleUrl: './tickets.scss',
})
export class TicketsComponent {
    protected readonly tickets = signal<Ticket[]>([
        {
            id: 1024,
            title: 'User cannot reset password',
            customer: 'Acme Corp',
            status: 'new',
        },
        {
            id: 1025,
            title: 'Billing page shows incorrect total',
            customer: 'Northstar Health',
            status: 'in-progress',
        },
        {
            id: 1026,
            title: 'Exported report is missing rows',
            customer: 'Velocity Labs',
            status: 'resolved',
        },
        {
            id: 1027,
            title: 'Login button disabled after failed attempt',
            customer: 'Summit Bank',
            status: 'closed',
        },
        {
            id: 1028,
            title: 'Production checkout error for enterprise account',
            customer: 'Atlas Retail',
            status: 'new',
            // 2.
            // status: 'escalated',
        },
    ]);
}