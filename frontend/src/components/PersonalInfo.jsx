export default function PersonalInfo({
  formData,
  phoneCodes,
  onChange,
}) {
  return (
    <section>
      <h3 className="text-red-600 font-semibold mb-3">
        Personal Information
      </h3>

      <div className="grid md:grid-cols-3 gap-4">
        <input
          className="input"
          placeholder="First Name"
          value={formData.firstName}
          onChange={(e) => onChange("firstName", e.target.value)}
        />
        <input
          className="input"
          placeholder="Middle Name"
          value={formData.middleName}
          onChange={(e) => onChange("middleName", e.target.value)}
        />
        <input
          className="input"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={(e) => onChange("lastName", e.target.value)}
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4 mt-4">
        <input
          type="email"
          className="input"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => onChange("email", e.target.value)}
        />

        <div className="flex gap-2">
          <input
            list="phone-codes"
            className="input w-32"
            placeholder="Code"
            value={formData.phone.countryCode}
            onChange={(e) =>
              onChange("phone.countryCode", e.target.value)
            }
          />
          <datalist id="phone-codes">
            {phoneCodes.map((c) => (
              <option key={c.code} value={c.code}>
                {c.country}
              </option>
            ))}
          </datalist>

          <input
            className="input flex-1"
            placeholder="Phone Number"
            value={formData.phone.number}
            onChange={(e) =>
              onChange("phone.number", e.target.value)
            }
          />
        </div>
      </div>
    </section>
  );
}
