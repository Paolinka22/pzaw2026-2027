import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import GuestItem, {type GuestProps} from './GuestItem.tsx';
import { useState } from 'react'
type FormData = Omit<GuestProps, "id">;
const initialGuests:GuestProps[] = [
  {
    id: "1",
    name: "Anna Kowalska",
    email: "anna@example.com",
    phone: "+48501123456",
    ticketType: "standard",
  },
  {
    id: "2",
    name: "Jan Nowak",
    email: "jan@example.com",
    phone: "+48602123456",
    ticketType: "vip",
  },
  {
    id: "3",
    name: "Maria Wiśniewska",
    email: "maria@example.com",
    phone: "+48603123456",
    ticketType: "student",
  },
];


function App() {
    const [rezerwacje, setRezerwacje] = useState<GuestProps[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    ticketType: ""
  });
    const [errors, setErrors] = useState<Partial<Record<keyof GuestProps, string>>>({});

  function validateForm(formData: FormData) {
    const errors: Partial<Record<keyof GuestProps, string>> = {};

    if (!formData.name.trim()){
        errors.name = "Wprowadź imię i  nazwisko!";
    } else if (formData.name.trim().length<3 || formData.name.trim().length>40){
        errors.name = "Imię musi mieć od 3 do 40 znaków!";
    }
    if (!formData.email.trim() || !formData.email.includes('@')){
        errors.email = "Podaj prawidłowy email";
    }
    if (formData.phone.trim().length!=9){
        errors.phone = "podaj prawidłowy numer";
    }
    if (!formData.ticketType){
        errors.ticketType = "Wybierz rodzaj rezerwacji postaci!";
    }
    return errors;
  }
  function handleSubmit(event:React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationError = validateForm(formData);
    setErrors(validationError);

    if(Object.keys(validationError).length > 0){
        console.error("Formularz zawiera błędy");
        return;
    }
    console.log("Formularz jest poprawny");

    const newCharacter: GuestProps = {
        id: crypto.randomUUID(),
        ...formData,
    };

    setRezerwacje([...rezerwacje, newCharacter]);
    setFormData({
      name: "",
      email: "",
      phone: "",
      ticketType: ""
    });
    setErrors({});
  }
    function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const {name, value, type} = event.target;

    setFormData(prev =>({
        ...prev,
        [name]: type === "checkbox" 
        ? (event.target as HTMLInputElement).checked
        : name === "poziom"
        ? Number(value)
        :value,

    }));
    setErrors(prev => ({
        ...prev,
        [name]: ""
    }));
  }
  return (
    <>
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">
            Event Guest Manager
          </span>
          <span id="authorName" className="text-white-50">
            NAZWISKO IMIĘ
          </span>
        </div>
      </nav>

      <main className="container pb-5">
        <div className="mb-4">
          <h1 className="h3 fw-bold">Zarządzanie uczestnikami</h1>
          <p className="text-secondary">
            Zarządzaj listą gości i rejestruj nowych uczestników wydarzenia.
          </p>
        </div>

        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Zarejestrowani uczestnicy
              </div>
              <div className="display-6 fw-bold">
                {initialGuests.length} <span className="fs-6 text-secondary">/ 10</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Wolne miejsca
              </div>
              <div className="display-6 fw-bold text-success">
                {10-initialGuests.length}
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Dostępność wydarzenia
              </div>
              <div className="mt-2">
                {initialGuests.length>=10
                ? <span className="badge bg-success fs-6">Rejestracja otwarta</span>
                : <span className="badge bg-success fs-6">Rejestracja zamknięta</span>
                }
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">

          <div className="col-lg-4">
            <section className="card shadow-sm p-4">
              <h2 className="h5 fw-bold mb-3">
                Dodaj uczestnika
              </h2>

              <form onSubmit={handleSubmit}>

                <div className="mb-3">
                  <label htmlFor='name' className="form-label">Imię i nazwisko</label>
                  <input name="name" type="text" className={`form-control ${errors.name ? "is-invalid" : ""}`} placeholder="Jan Kowalski" value={formData.name} onChange={handleChange} />
                  <div className="invalid-feedback">Podaj poprawne imię i nazwisko.</div>
                  {errors && (<div className="invalid-feedback">{errors.name}</div>)}
                </div>

                <div className="mb-3">
                  <label htmlFor='email' className="form-label">E-mail</label>
                  <input name="email" type="email" className={`form-control ${errors.email ? "is-invalid" : ""}`} placeholder="jan@Kowalski.com" value={formData.email} onChange={handleChange} />
                  <div className="invalid-feedback">Podaj poprawny e-mail.</div>
                  {errors && (<div className="invalid-feedback">{errors.email}</div>)}
                </div>
                <div className="mb-3">
                  <label htmlFor='phone' className="form-label">Telefon</label>
                  <input name="phone" type="phone" className={`form-control ${errors.phone ? "is-invalid" : ""}`} placeholder="000000000" value={formData.phone} onChange={handleChange} />
                  <div className="invalid-feedback">Podaj poprawny numer telefonu.</div>
                  {errors && (<div className="invalid-feedback">{errors.phone}</div>)}
                </div>

                <div className="mb-3">
                  <label htmlFor='ticketType'>Podaj rasę postaci: </label>
                  <select className={`form-control ${errors.ticketType ? "is-invalid" : ""}`} id='ticketType' name='ticketType' value={formData.ticketType} onChange={handleChange}>
                    <option value="">Wybierz opcję</option>
                    <option value="Standard">Standard</option>
                    <option value="Student">Student</option>
                    <option value="VIP">VIP</option>
                    <option value="Premium">Premium</option>
                    <option value="Speaker">Speaker</option>
                  </select>
                  {errors && (<div className="invalid-feedback">{errors.ticketType}</div>)}
                </div>

                <button type="submit" className="btn btn-primary w-100">Dodaj uczestnika</button>

              </form>
            </section>
          </div>


          <div className="col-lg-8">

            <section className="card shadow-sm p-4">

              <div className="d-flex justify-content-between
                            align-items-center mb-3">

                <h2 className="h5 fw-bold mb-0">
                  Lista uczestników
                </h2>

                <span className="badge bg-primary">
                  3 uczestników
                </span>

              </div>


              {/* <!-- SEARCH AND FILTER --> */}
              {/* <div className="row g-2 mb-4">

                <div className="col-md-7">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Szukaj uczestnika..."
                  />
                </div>

                <div className="col-md-5">
                  <select className="form-select">
                    <option>Wszystkie bilety</option>
                    <option>Standard</option>
                    <option>Student</option>
                    <option>VIP</option>
                    <option>Premium</option>
                    <option>Speaker</option>
                  </select>
                </div>

              </div> */}


              <div className="list-group list-group-flush">

                {initialGuests.map((guest) =>(
                  <GuestItem key={guest.id} {...guest} />
                ))}

              </div>

              {/* <!-- EMPTY STATE --> */}
              <div className="text-center text-secondary py-4 d-none">
                Brak uczestników spełniających kryteria wyszukiwania.
              </div>

            </section>

          </div>

        </div>


        {/* <!-- FOOTER --> */}
        <footer className="text-center text-secondary small mt-5">
          Event Guest Manager &copy; 2026
        </footer>

      </main>
    </>
  )
}

export default App
