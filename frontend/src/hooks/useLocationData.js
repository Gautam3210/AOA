import { useEffect, useState } from "react";
import {fetchCitiesByCountryState} from '../services/cityService'
import {fetchCountries} from '../services/countryServices'
import {fetchStatesByCountry} from '../services/stateServices'
import {fetchCityStateByZip} from '../services/zipService'
  
import { COUNTRY_ISO } from "../constants/countryIso";

export function useLocationData() {
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCountries().then(setCountries).catch(() =>
      setError("Failed to load countries")
    );
  }, []);

  const loadStates = async (country) => {
    try {
      setLoading(true);
      setStates(await fetchStatesByCountry(country));
      setCities([]);
    } catch {
      setError("Failed to load states");
    } finally {
      setLoading(false);
    }
  };

const loadCities = async (country, state, options = {}) => {
  try {
    setLoading(true);
    let cityList = await fetchCitiesByCountryState(country, state);

    if (
      options.includeCity &&
      !cityList.includes(options.includeCity)
    ) {
      cityList = [options.includeCity, ...cityList];
    }

    setCities(cityList);
    return cityList;
  } catch {
    setError("Failed to load cities");
    return [];
  } finally {
    setLoading(false);
  }
};



  const autoFillByZip = async (country, zipcode) => {
    const iso = COUNTRY_ISO[country];
    if (!iso) return null;

    return await fetchCityStateByZip(iso, zipcode);
  };

  return {
    countries,
    states,
    cities,
    loading,
    error,
    loadStates,
    loadCities,
    autoFillByZip,
  };
}
