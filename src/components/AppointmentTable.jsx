export default function AppointmentTable({ items, canMark, canCancel, onMark, onCancel }) {
  return (
    <div className="card">
      <table className="table">
        <thead>
          <tr>
            <th>Paciente</th>
            <th>Doctor</th>
            <th>Fecha</th>
            <th>Hora</th>
            <th>Síntomas</th>
            <th>Estado</th>
            {(canMark || canCancel) && <th>Acciones</th>}
          </tr>
        </thead>
        <tbody>
          {items.length === 0 && (
            <tr><td colSpan={7}>Sin registros</td></tr>
          )}
          {items.map(a => (
            <tr key={a.id}>
              <td>{a.patientName}</td>
              <td>{a.doctor}</td>
              <td>{a.date}</td>
              <td>{a.time}</td>
              <td>{a.symptoms}</td>
              <td>
                {a.status === 'scheduled' && <span className="badge">Agendada</span>}
                {a.status === 'attended' && <span className="badge ok">Atendida</span>}
                {a.status === 'canceled' && <span className="badge muted">Cancelada</span>}
              </td>
              {(canMark || canCancel) && (
                <td className="row">
                  {canMark && a.status === 'scheduled' && (
                    <button className="btn" onClick={() => onMark(a.id, 'attended')}>Marcar atendida</button>
                  )}
                  {canCancel && a.status === 'scheduled' && (
                    <button className="btn danger" onClick={() => onCancel(a.id)}>Cancelar</button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
