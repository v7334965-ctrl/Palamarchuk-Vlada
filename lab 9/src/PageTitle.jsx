import { CalendarDays } from 'lucide-react';

export default function PageTitle({ title, picture }) {
    const today = new Date().toLocaleDateString('ru-RU', {
        weekday: 'long', day: 'numeric', month: 'long'
    });

    return (
        <div className="page-title">
            <div>
                <div className="date"><CalendarDays /> <span>{today}</span></div>
                <h1>{title}</h1>
            </div>
            <img src={picture} alt="" />
        </div>
    );
}
