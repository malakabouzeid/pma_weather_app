export async function fetchLocationVideos(location) {
  const encodedLocation = encodeURIComponent(location);

  return [
    {
      id: `${location}-travel-guide`,
      title: `${location} travel guide videos`,
      channelTitle: "YouTube Search",
      thumbnail: "",
      url: `https://www.youtube.com/results?search_query=${encodedLocation}+travel+guide`
    },
    {
      id: `${location}-weather`,
      title: `${location} weather and city videos`,
      channelTitle: "YouTube Search",
      thumbnail: "",
      url: `https://www.youtube.com/results?search_query=${encodedLocation}+weather+city`
    }
  ];
}
