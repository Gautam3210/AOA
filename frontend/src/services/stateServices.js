export const fetchStatesByCountry = async (countryName) => {
  try {
    const response = await fetch(
      "https://countriesnow.space/api/v0.1/countries/states",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ country: countryName })
      }
    );

    const result = await response.json();

    if (!result?.data?.states) return [];

    return result.data.states.map((s) => s.name);
  } catch (error) {
    console.error("State fetch failed:", error);
    return [];
  }
};
