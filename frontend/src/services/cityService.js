export const fetchCitiesByCountryState = async (country, state) => {
  try {
    const response = await fetch(
      "https://countriesnow.space/api/v0.1/countries/state/cities",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          country,
          state,
        }),
      },
    );

    const result = await response.json();

    if (!result?.data) return [];

    return result.data; // array of city names
  } catch (error) {
    console.error("City fetch failed:", error);
    return [];
  }
};
