export default function ProfessionalInfo({
  specialization,
  role,
  onChange,
}) {
  return (
    <section>
      <h3 className="text-red-600 font-semibold mb-3">
        Professional Details
      </h3>

      <div className="grid md:grid-cols-2 gap-4">
        <input
          className="input"
          placeholder="Specialization"
          value={specialization}
          onChange={(e) =>
            onChange("specialization", e.target.value)
          }
        />
        <input
          className="input"
          placeholder="Role"
          value={role}
          onChange={(e) =>
            onChange("role", e.target.value)
          }
        />
      </div>
    </section>
  );
}
