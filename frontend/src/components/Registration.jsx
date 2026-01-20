import { useEffect, useState } from "react";
import axios from 'axios'
import PersonalInfo from "./PersonalInfo";
import ProfessionalInfo from "./ProfessionalInfo";
import AddressSection from "./AddressSection";
import { useLocationData } from "../hooks/useLocationData";
import { fetchPhoneCountryCodes } from "../services/phoneCodeServices";

const INITIAL_FORM = {
  firstName: "",
  middleName: "",
  lastName: "",
  email: "",
  phone: {
    countryCode: "",
    number: "",
  },
  specialization: "",
  role: "",
  address: {
    country: "",
    state: "",
    city: "",
    zipcode: "",
    street: "",
    houseNo: "",
  },
};

export default function UserForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [phoneCodes, setPhoneCodes] = useState([]);

  const {
    countries,
    states,
    cities,
    loading,
    error,
    loadStates,
    loadCities,
    autoFillByZip,
  } = useLocationData();

  useEffect(() => {
    fetchPhoneCountryCodes().then(setPhoneCodes);
  }, []);

  /* 🔹 Generic nested updater (safe & scalable) */
  const updateField = (path, value) => {
    setFormData((prev) => {
      const updated = structuredClone(prev);
      let ref = updated;
      const keys = path.split(".");
      keys.slice(0, -1).forEach((k) => (ref = ref[k]));
      ref[keys.at(-1)] = value;
      return updated;
    });
  };

  /* 🔹 ZIP → State + City auto-fill (FIXED) */
  const handleZipBlur = async () => {
    const { country, zipcode } = formData.address;
    if (!country || !zipcode) return;

    const result = await autoFillByZip(country, zipcode);
    if (!result) return;

    // 1️⃣ Update country/state first
    updateField("address.state", result.state);
    updateField("address.city", "");

    // 2️⃣ Load cities AND inject ZIP city if missing
    await loadCities(country, result.state, {
      includeCity: result.city,
    });

    // 3️⃣ Set city AFTER options exist
    updateField("address.city", result.city);
  };

  /* 🔹 Submit */
  const handleSubmit = async(e) => {
    e.preventDefault();
    console.log(" FINAL FORM DATA:", formData);
    // TODO: API call
    const result = await axios.post(`http://localhost:3000/users`, formData)
  };

  return (
    <div className="min-h-screen bg-red-50 flex items-center justify-center p-6">
      <div className="w-full max-w-5xl bg-white rounded-xl shadow-lg border border-red-200">
        <div className="bg-red-600 text-white text-center py-4 rounded-t-xl">
          <h2 className="text-2xl font-semibold">Staff Registration </h2>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* PERSONAL INFO */}
          <PersonalInfo
            formData={formData}
            phoneCodes={phoneCodes}
            onChange={updateField}
          />

          {/* PROFESSIONAL INFO */}
          <ProfessionalInfo
            specialization={formData.specialization}
            role={formData.role}
            onChange={updateField}
          />

          {/* ADDRESS */}
          <AddressSection
            address={formData.address}
            countries={countries}
            states={states}
            cities={cities}
            onChange={updateField}
            onCountryChange={async (country) => {
              updateField("address.country", country);
              updateField("address.state", "");
              updateField("address.city", "");
              await loadStates(country);
            }}
            onStateChange={async (state) => {
              updateField("address.state", state);
              updateField("address.city", "");
              await loadCities(formData.address.country, state);
            }}
            onZipBlur={handleZipBlur}
          />

          {error && (
            <p className="text-red-500 text-center font-medium">{error}</p>
          )}

          {/* SUBMIT */}
          <div className="text-center pt-4">
            <button
              type="submit"
              disabled={loading}
              className="bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white px-8 py-2 rounded-lg font-semibold transition"
            >
              {loading ? "Submitting..." : "Register Staff"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
