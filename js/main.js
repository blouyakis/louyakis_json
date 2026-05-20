function MainModule(listingsID = "#listings") {
  const me = {};


  const listingsElement = document.querySelector(listingsID);

  function getListingCode(listing) {
    const amenities = listing.amenities
      ? JSON.parse(listing.amenities).slice(0, 3).join(", ")
      :"N/A";
    return `
    <div class="col-4 mb-4">
  <div class="listing card h-100">
    <img
      src="${listing.picture_url || listing.host_picture_url}"
      class="card-img-top"
      alt="AirBNB Listing"
    />
    <div class="card-body">
      <h2 class="card-title">${listing.name}</h2>
      <div class="text-success fw=bold">${listing.price}</div>
      <p class="card-text">${listing.description}</p>
      <div><strong>Amenities:</strong> ${amenities}</div>
      
      <div class="d-flex align-items-center mt-3">
        <img
          src="$listing.host_thumbnail_url}"
          width="40"
          class="rounded-circle me-2"
        />
        <span>${listing.host_name}</span>
      </div>
      <a href="#" class="btn btn-outline_primary mt-2">View Listing</a>
    </div>
    console.log(listing.picture_url);
  </div>
  <!-- /card -->
  </div>

  `;
  }

  function redraw(listings) {
    listingsElement.innerHTML = "";
    // for (let i = 0; i < listings.length; i++) {
    //   listingsElement.innerHTML += getListingCode(listings[i]);
    // }

    // for (let listing of listings) {
    //   console.log("listing", listing );
    //   listingsElement.innerHTML += getListingCode(listing);
    // }

    listingsElement.innerHTML = listings.map(getListingCode).join("\n");
  }

  async function loadData() {
    const res = await fetch("./airbnb_sf_listings_500.json");
    const listings = await res.json();


    me.redraw(listings.slice(0, 50));
  }

  me.redraw = redraw;
  me.loadData = loadData;

  return me;
}

const main = MainModule();


main.loadData();