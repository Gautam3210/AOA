export const fetchPhoneCountryCodes = async () => {
  try {
    const response = await fetch(
      "https://restcountries.com/v3.1/all?fields=name,idd"
    );

    const data = await response.json();

    if (!Array.isArray(data)) return [];

    const codes = [];

    data.forEach((country) => {
      const root = country?.idd?.root;
      const suffixes = country?.idd?.suffixes;

      if (root && Array.isArray(suffixes)) {
        suffixes.forEach((suf) => {
          codes.push({
            country: country.name.common,
            code: `${root}${suf}`
          });
        });
      } else if (root) {
        codes.push({
          country: country.name.common,
          code: root
        });
      }
    });

    // remove duplicates & sort
    return Array.from(
      new Map(codes.map((c) => [c.code, c])).values()
    ).sort((a, b) => a.code.localeCompare(b.code));
  } catch (error) {
    console.error("Phone code fetch failed:", error);
    return [];
  }
};
