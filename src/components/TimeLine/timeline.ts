import "./timeline.scss";
import template from "./timeline.html";
import { timelineData } from "../../data/timeline-data";
import { TimelinePeriod } from "../../data/timeline-types";

export class TimeLine { 
    private container: HTMLElement;
    private periods: TimelinePeriod[];
    private activeIndex: number = 0;

    constructor(container: HTMLElement) { 
        this.container = container;
        this.periods = timelineData;

        this.render();
        this.bindEvents();
        this.update();
    }

    private render(): void { 
        this.container.innerHTML = template;
    }

    private update(): void {
        this.renderYears();
        this.renderEvents();
    }

    public setActive(index: number): void {
        if (index < 0 || index >= this.periods.length) {
            return;
        }

        this.activeIndex = index;
        this.update();
    }

    public next(): void { 
        const nextIndex = this.activeIndex + 1;
        if (nextIndex >= this.periods.length) { 
            return;
        }
        this.setActive(nextIndex);
    }

    public prev(): void { 
        const prevIndex = this.activeIndex - 1;
        if (prevIndex < 0) { 
            return;
        }
        this.setActive(prevIndex);
    }
    private renderYears(): void { 
        const formEl = this.container.querySelector<HTMLElement>(
            ".timeline__year--form"
        );
        const toEl = this.container.querySelector<HTMLElement>(
            ".timeline__year--to"
        );

        if (!formEl || !toEl) return;

        const activePeriod = this.periods[this.activeIndex];
        formEl.textContent = String(activePeriod.from);
        toEl.textContent = String(activePeriod.to);
    }

    private renderEvents(): void {
        const list = this.container.querySelector<HTMLUListElement>(
            ".timeline__events"
        );

        if (!list) return;

        const activePeriod = this.periods[this.activeIndex];
        list.innerHTML = "";

        activePeriod.events.forEach(event => {
            const li = document.createElement("li");
            li.textContent = `${event.year} — ${event.text}`;
            list.appendChild(li);
        });
    }

    private bindEvents(): void { 
        const prevBtn = this.container.querySelector<HTMLButtonElement>(
            ".timeline__btn--prev"
        );
        const nextBtn = this.container.querySelector<HTMLButtonElement>(
            ".timeline__btn--next"
        );

        if (prevBtn) { 
            prevBtn.addEventListener("click", () => {
                this.prev();
            });
        }
        if (nextBtn) { 
            nextBtn.addEventListener("click", () => {
                this.next();
            })
        }
    }
}