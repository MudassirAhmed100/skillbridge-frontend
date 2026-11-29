var selected_page = "";

function select_hire() {
    selected_page = "details.html";
    document.getElementById("selection_status").textContent = "You selected Hire Someone.";
    document.getElementById("continue_link").href = selected_page;
    document.getElementById("hire_box").classList.add("selected_box");
    document.getElementById("get_hired_box").classList.remove("selected_box");
}

function select_get_hired() {
    selected_page = "interactive.html";
    document.getElementById("selection_status").textContent = "You selected Get Hired.";
    document.getElementById("continue_link").href = selected_page;
    document.getElementById("get_hired_box").classList.add("selected_box");
    document.getElementById("hire_box").classList.remove("selected_box");
}

function check_continue(event) {
    if (selected_page == "") {
        event.preventDefault();
        document.getElementById("selection_status").textContent = "Please select an option before continuing.";
    }
}

function submit_skill_profile(event) {
    event.preventDefault();

    var name = document.getElementById("student_name").value.trim();
    var batch = document.getElementById("batch_number").value.trim();
    var experience = document.getElementById("experience").value.trim();
    var category = document.getElementById("skill_category").value;
    var linkedin = document.getElementById("linkedin").value.trim();
    var github = document.getElementById("github").value.trim();
    var status = document.getElementById("form_status");

    if (name == "") {
        status.textContent = "Please enter your name.";
    }
    else if (batch == "" || batch.length != 4 || isNaN(batch)) {
        status.textContent = "Please enter a valid 4-digit batch year (Example: 2026).";
    }
    else if (category == "") {
        status.textContent = "Please select a skill category.";
    }
    else if (experience == "") {
        status.textContent = "Please enter your experience.";
    }
    else if (linkedin != "" && linkedin.indexOf(".") == -1) {
        status.textContent = "Please enter a valid LinkedIn link or leave it blank.";
    }
    else if (github != "" && github.indexOf(".") == -1) {
        status.textContent = "Please enter a valid GitHub link or leave it blank.";
    }
    else {
        var profile_address = "submitted_profile.html?student_name=" + encodeURIComponent(name);
        profile_address = profile_address + "&batch_number=" + encodeURIComponent(batch);
        profile_address = profile_address + "&skill_category=" + encodeURIComponent(category);
        profile_address = profile_address + "&experience=" + encodeURIComponent(experience);
        profile_address = profile_address + "&linkedin=" + encodeURIComponent(linkedin);
        profile_address = profile_address + "&github=" + encodeURIComponent(github);
        window.location.href = profile_address;
    }
}

function load_submitted_profile() {
    var display_name = document.getElementById("display_name");
    if (display_name == null) {
        return;
    }

    var query = window.location.search.substring(1);

    if (query == "") {
        display_name.textContent = "No Profile Submitted Yet";
        document.getElementById("display_batch").textContent = "Not provided";
        document.getElementById("display_category").textContent = "Not provided";
        document.getElementById("display_experience").textContent = "Go to the Publish page to create your student profile.";
        document.getElementById("display_linkedin").textContent = "Not provided";
        document.getElementById("display_github").textContent = "Not provided";
        document.getElementById("edit_profile_link").textContent = "Create Profile";
        return;
    }

    var values = query.split("&");

    for (var i = 0; i < values.length; i++) {
        var pair = values[i].split("=");
        if (pair.length < 2) {
            continue;
        }

        var name = pair[0];
        var value = decodeURIComponent(pair[1].replace(/\+/g, " "));

        if (name == "student_name") {
            display_name.textContent = value;
        }
        if (name == "batch_number") {
            document.getElementById("display_batch").textContent = value;
        }
        if (name == "skill_category") {
            document.getElementById("display_category").textContent = value;
        }
        if (name == "experience") {
            document.getElementById("display_experience").textContent = value;
        }
        if (name == "linkedin") {
            if (value == "") {
                document.getElementById("display_linkedin").textContent = "Not provided";
            }
            else {
                document.getElementById("display_linkedin").textContent = value;
            }
        }
        if (name == "github") {
            if (value == "") {
                document.getElementById("display_github").textContent = "Not provided";
            }
            else {
                document.getElementById("display_github").textContent = value;
            }
        }
    }

    document.getElementById("edit_profile_link").href = "interactive.html" + window.location.search;
}

function load_profile_for_edit() {
    if (document.getElementById("student_name") == null) {
        return;
    }

    var query = window.location.search.substring(1);
    if (query == "") {
        return;
    }

    var values = query.split("&");

    for (var i = 0; i < values.length; i++) {
        var pair = values[i].split("=");
        if (pair.length < 2) {
            continue;
        }

        var name = pair[0];
        var value = decodeURIComponent(pair[1].replace(/\+/g, " "));

        if (name == "student_name") {
            document.getElementById("student_name").value = value;
        }
        if (name == "batch_number") {
            document.getElementById("batch_number").value = value;
        }
        if (name == "skill_category") {
            document.getElementById("skill_category").value = value;
        }
        if (name == "experience") {
            document.getElementById("experience").value = value;
        }
        if (name == "linkedin") {
            document.getElementById("linkedin").value = value;
        }
        if (name == "github") {
            document.getElementById("github").value = value;
        }
    }
}

function search_profiles() {
    var search_text = document.getElementById("profile_search").value.trim().toLowerCase();
    var cards = document.getElementsByClassName("profile_card");
    var found_count = 0;

    for (var i = 0; i < cards.length; i++) {
        var card_text = cards[i].getAttribute("data-search");

        if (search_text == "" || card_text.indexOf(search_text) != -1) {
            cards[i].style.display = "";
            found_count = found_count + 1;
        }
        else {
            cards[i].style.display = "none";
        }
    }

    var search_status = document.getElementById("search_status");

    if (search_status != null) {
        if (search_text == "") {
            search_status.textContent = "Showing all profiles.";
        }
        else if (found_count == 0) {
            search_status.textContent = "No matching profiles found.";
        }
        else {
            search_status.textContent = found_count + " profile(s) found.";
        }
    }
}

function setup_events() {
    var hire_button = document.getElementById("hire_button");
    var get_hired_button = document.getElementById("get_hired_button");
    var continue_link = document.getElementById("continue_link");

    if (hire_button != null) {
        hire_button.addEventListener("click", select_hire);
    }
    if (get_hired_button != null) {
        get_hired_button.addEventListener("click", select_get_hired);
    }
    if (continue_link != null) {
        continue_link.addEventListener("click", check_continue);
    }

    var profile_form = document.getElementById("profile_form");
    if (profile_form != null) {
        profile_form.addEventListener("submit", submit_skill_profile);
    }

    var search_button = document.getElementById("search_button");
    var profile_search = document.getElementById("profile_search");
    if (search_button != null) {
        search_button.addEventListener("click", search_profiles);
    }
    if (profile_search != null) {
        profile_search.addEventListener("input", search_profiles);
    }
}

setup_events();
load_submitted_profile();
load_profile_for_edit();
