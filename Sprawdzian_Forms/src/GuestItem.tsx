import './App.css'
export interface GuestProps {
    /** unikatowy identyfikator rezerwacji */
    id: string,
    /** imię do rezewacji */
    name: string
    /** e-mail do rezewacji */
    email: string
    /** numer telefonu do rezewacji  */
    phone: string
    /** typ rejestracji */
    ticketType: string
}
export function GuestItem({id, name, email, phone, ticketType}:GuestProps){
    return(
        <article className="list-group-item px-0 py-3">

            <div className="d-flex align-items-center gap-3">
                <div className="guest-avatar">{ name[0]}</div>

                <div className="flex-grow-1">
                    <div className="fw-semibold">{name}</div>
                    <div className="small text-secondary">{email}</div>
                    <div className="small text-secondary">{phone}</div>
                </div>

                <div className="text-end">
                    <span className="badge bg-primary">{ticketType}</span>
                    <div className="mt-2">
                        <button className="btn btn-sm btn-outline-danger" type="button">Usuń</button>
                    </div>
                </div>

            </div>
        </article>
    )
}
export default GuestItem;