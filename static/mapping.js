const URL = "https://catfact.ninja/fact";

const getfacts = async () => {
  console.log("getting data...");

  try {
    const response = await fetch(URL);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();

    console.log(data);
    return data;
  } catch (error) {
    console.error("Could not get data:", error);
    return null;
  }
};

getfacts();
