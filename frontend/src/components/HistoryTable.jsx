import { Download, Pencil, Trash2 } from "lucide-react";
import { exportUrl } from "../services/api.js";

export function HistoryTable({ records, onDelete, onUpdate }) {
  return (
    <section className="section-block">
      <div className="section-heading">
        <h2>Saved requests</h2>
        <div className="export-actions">
          <a href={exportUrl("json")} target="_blank" rel="noreferrer">
            <Download size={16} aria-hidden="true" />
            JSON
          </a>
          <a href={exportUrl("csv")}>
            <Download size={16} aria-hidden="true" />
            CSV
          </a>
          <a href={exportUrl("pdf")}>
            <Download size={16} aria-hidden="true" />
            PDF
          </a>
        </div>
      </div>

      {!records.length ? (
        <p className="muted">Saved weather requests will appear here after a successful search.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Location</th>
                <th>Condition</th>
                <th>Temp</th>
                <th>Saved</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {records.map((record) => (
                <tr key={record._id}>
                  <td>{record.resolvedLocation}</td>
                  <td>{record.weather?.condition}</td>
                  <td>{Math.round(record.weather?.temperature)}&deg;C</td>
                  <td>{new Date(record.createdAt).toLocaleString()}</td>
                  <td>
                    <button type="button" onClick={() => onUpdate(record)} title="Update notes">
                      <Pencil size={16} aria-hidden="true" />
                    </button>
                    <button type="button" onClick={() => onDelete(record._id)} title="Delete record">
                      <Trash2 size={16} aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
