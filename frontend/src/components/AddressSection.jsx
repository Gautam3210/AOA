export default function AddressSection({
  address,
  countries,
  states,
  cities,
  onChange,
  onCountryChange,
  onStateChange,
  onZipBlur,
}) {
  return (
    <section>
      <h3 className="text-red-600 font-semibold mb-3">
        Address
      </h3>

      <div className="grid md:grid-cols-3 gap-4">
        <select
          className="input"
          value={address.country}
          onChange={(e) => onCountryChange(e.target.value)}
        >
          <option value="">Select Country</option>
          {countries.map((c) => (
            <option key={c.name} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          className="input"
          value={address.state}
          onChange={(e) => onStateChange(e.target.value)}
        >
          <option value="">Select State</option>
          {states.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <select
          className="input"
          value={address.city}
          onChange={(e) =>
            onChange("address.city", e.target.value)
          }
        >
          <option value="">Select City</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mt-4">
        <input
          className="input"
          placeholder="Zip Code"
          value={address.zipcode}
          onBlur={onZipBlur}
          onChange={(e) =>
            onChange("address.zipcode", e.target.value)
          }
        />
        <input
          className="input"
          placeholder="Street"
          value={address.street}
          onChange={(e) =>
            onChange("address.street", e.target.value)
          }
        />
        <input
          className="input"
          placeholder="House No"
          value={address.houseNo}
          onChange={(e) =>
            onChange("address.houseNo", e.target.value)
          }
        />
      </div>
    </section>
  );
}
