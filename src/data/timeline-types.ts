export interface TimelineEvent { 
    year: number;
    text: string
}

export interface TimelinePeriod { 
    from: number;
    to: number;
    events: TimelineEvent[];
}