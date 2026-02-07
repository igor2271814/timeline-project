import "./timeline.scss";
import template from "./timeline.html";
import { timelineData } from "../../data/timeline-data";
import { TimelinePeriod } from "../../data/timeline-types";

export class TimeLine { 
    private container: HTMLElement;
    private periods: TimelinePeriod[];
    private activeIndex: number = 0;
    private circlePoints: {x: number, y: number}[] = [];

    constructor(container: HTMLElement) { 
        this.container = container;
        this.periods = timelineData;
        
        this.render();
        this.bindEvents();
        this.update();
    }

    private render(): void { 
        this.container.innerHTML = template;
        this.renderCircle();
    }

    private renderCircle(): void {
        const circleContainer = this.container.querySelector('.timeline__circle');
        if (!circleContainer) return;
    
        circleContainer.innerHTML = '';
        
        const radius = 200;
        const centerX = 400;
        const centerY = 300;
        const numPoints = this.periods.length;
        
        // Рассчитываем позиции точек
        this.circlePoints = this.calculateCirclePoints(centerX, centerY, radius, numPoints);
        
        // Создаём SVG контейнер
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', '800');
        svg.setAttribute('height', '600');
        svg.setAttribute('viewBox', '0 0 800 600');
        
        // Отрисовываем окружность (опционально)
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', centerX.toString());
        circle.setAttribute('cy', centerY.toString());
        circle.setAttribute('r', radius.toString());
        circle.setAttribute('fill', 'none');
        circle.setAttribute('stroke', '#ddd');
        circle.setAttribute('stroke-width', '2');
        svg.appendChild(circle);
        
        // Отрисовываем точки
        this.circlePoints.forEach((point, index) => {
            const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            dot.setAttribute('cx', point.x.toString());
            dot.setAttribute('cy', point.y.toString());
            dot.setAttribute('r', '12'); // размер точки
            dot.setAttribute('data-index', index.toString());
            dot.classList.add('timeline__dot');
            
            if (index === this.activeIndex) {
                dot.classList.add('active');
            }
            
            // Добавляем обработчик клика
            dot.addEventListener('click', () => {
                this.setActive(index);
            });
            
            svg.appendChild(dot);
            
            // Можно добавить номер/текст рядом с точкой
            const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            text.setAttribute('x', (point.x + 20).toString());
            text.setAttribute('y', (point.y + 5).toString());
            text.textContent = this.periods[index].from.toString();
            text.classList.add('timeline__dot-label');
            svg.appendChild(text);
        });
        
        circleContainer.appendChild(svg);
    }
    
    private calculateCirclePoints(
        centerX: number,
        centerY: number,
        radius: number,
        numPoints: number,
        startAngle: number = -Math.PI / 2 // начинаем сверху
    ): {x: number, y: number}[] {
        const points = [];
        const angleStep = (2 * Math.PI) / numPoints;
        
        for (let i = 0; i < numPoints; i++) {
            const angle = startAngle + i * angleStep;
            const x = centerX + radius * Math.cos(angle);
            const y = centerY + radius * Math.sin(angle);
            points.push({ x, y });
        }
        
        return points;
    }

    private update(): void {
        this.renderYears();
        this.renderEvents();
        this.updateCircle();
    }
    
    private updateCircle(): void {
        const dots = this.container.querySelectorAll('.timeline__dot');
        dots.forEach((dot, index) => {
            if (index === this.activeIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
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
            this.setActive(0);
        }
        this.setActive(nextIndex);
    }

    public prev(): void { 
        const prevIndex = this.activeIndex - 1;
        if (prevIndex < 0) { 
            this.setActive(5);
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