const header = `
<nav class="navbar navbar-expand-lg navbar-light bg-light">
    <div id="NAV" class="container-fluid">
      <a class="navbar-brand" href="#">
        <img src="./Images/final logo..jpg" height="50px"></a>

      <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
        data-bs-target="#navbarSupportedContent">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarSupportedContent">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">

          <li class="nav-item Home">
            <a class="nav-link active" href="#">Home</a>
          </li>

          <li class="nav-item About">
            <a class="nav-link active" href="#about">About Us</a>
          </li>

          <li class="nav-item dropdown Categories">
            <a class="nav-link active dropdown-toggle" href="category.html" role="button" data-bs-toggle="dropdown">
              Categories
            </a>
            <ul class="dropdown-menu">
              <li><a class="dropdown-item" href="bulb.html">Bulbs</a></li>
              <li><a class="dropdown-item" href="spotlight.html">Spot Lights</a></li>
              <li><a class="dropdown-item" href="Decorationlights.html">Decoration Lights</a></li>
              <li><a class="dropdown-item" href="Smartlights.html">Smart Lights</a></li>
            </ul>
          </li>

          <li class="nav-item Gallery">
            <a class="nav-link active" href="gallery.html">Gallery</a>
          </li>

          <li class="nav-item Contact">
            <a class="nav-link active" href="Contact Us.html">Contact Us</a>
          </li>

          <li class="nav-item Contact">
            <a class="nav-link active" href="feedback.html">Reviews</a>
          </li>

           <li class="nav-item Contact">
            <a class="nav-link active" href="#">Site Map</a>
          </li>

        </ul>

      </div>
    </div>
  </nav>
`

export default header;