export const fetchCountries = async () => {
  try {
    const response = await fetch(
      "https://restcountries.com/v3.1/all?fields=name,idd",
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      },
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();

    //  Ensure data is an array
    if (!Array.isArray(data)) {
      throw new Error("Invalid country data format");
    }

    return data
      .map((country) => ({
        name: country?.name?.common || "",
        code: country?.idd?.root
          ? `${country.idd.root}${country.idd.suffixes?.[0] || ""}`
          : "",
      }))
      .filter((c) => c.name)
      .sort((a, b) => a.name.localeCompare(b.name));
  } catch (error) {
    console.error("Country fetch failed:", error.message);
    return []; //  VERY IMPORTANT fallback
  }
};
