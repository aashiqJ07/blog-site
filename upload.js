document.addEventListener("DOMContentLoaded", () => {
  const userData = sessionStorage.getItem("loggedInUser");
  if (!userData) {
    alert("Please login to upload a blog.");
    window.location.href = "login.html";
    return;
  }

  const uploadForm = document.getElementById("uploadForm");
  if (!uploadForm) {
    console.error("Upload form not found!");
    return;
  }

  uploadForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const title = document.getElementById("blogTitle").value.trim();
    const content = document.getElementById("blogContent").value.trim();
    const date = document.getElementById("blogDate").value;
    const imageInput = document.getElementById("blogImage");

    if (!title || !content || !date || !imageInput || imageInput.files.length === 0) {
      alert("Please fill in all fields.");
      return;
    }

    const imageFile = imageInput.files[0];
    const reader = new FileReader();

    reader.onload = function () {
      const user = JSON.parse(sessionStorage.getItem("loggedInUser")) || {};
      const blogData = {
        title,
        content,
        date,
        image: reader.result,
        author: user.email || "Anonymous",
      };

      // Save to localStorage (simulate database)
      let blogs = JSON.parse(localStorage.getItem("blogs")) || [];
      blogs.push(blogData);
      localStorage.setItem("blogs", JSON.stringify(blogs));

      alert("✅ Blog uploaded successfully!");
      uploadForm.reset();
    };

    reader.readAsDataURL(imageFile);
  });
});
