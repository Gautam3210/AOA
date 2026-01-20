export const fetchCityStateByZip = async (countryCode, zip) => {
  try {
    const response = await fetch(
      `https://api.zippopotam.us/${countryCode}/${zip}`
    );

    if (!response.ok) return null;

    const data = await response.json();

    return {
      city: data.places?.[0]?.["place name"] || "",
      state: data.places?.[0]?.["state"] || ""
    };
  } catch (error) {
    console.error("ZIP lookup failed:", error);
    return null;
  }
};
