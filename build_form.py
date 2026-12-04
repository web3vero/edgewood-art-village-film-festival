#!/usr/bin/env python3
import json, subprocess, sys
FORM_ID = "1J9ylR8wwbtjT83y7KiBEikQgddAVISWjt-JB_1oS2j4"
NEXT=[0]
def _idx():
    i=NEXT[0]; NEXT[0]+=1; return i
CLI = "/opt/hatch/bin/hatch_gws_cli"

def call(payload):
    r = subprocess.run([CLI, "forms", "forms", "batchUpdate", "--params", json.dumps({"formId": FORM_ID}), "--json", json.dumps(payload)], capture_output=True, text=True)
    print(r.stdout)
    if r.returncode != 0:
        print(r.stderr, file=sys.stderr)
        raise SystemExit(r.returncode)
    return json.loads(r.stdout)

def text(title, desc="", paragraph=True, required=False):
    item={"title": title, "description": desc, "questionItem": {"question": {"required": required, "textQuestion": {"paragraph": paragraph}}}}
    return {"createItem": {"item": item, "location": {"index": _idx()}}}

def choice(title, desc="", options=None, qtype="RADIO", required=False):
    item={"title": title, "description": desc, "questionItem": {"question": {"required": required, "choiceQuestion": {"type": qtype, "options": [{"value": o} for o in options], "shuffle": False}}}}
    return {"createItem": {"item": item, "location": {"index": _idx()}}}

def page(title, desc=""):
    item={"title": title, "description": desc, "pageBreakItem": {}}
    return {"createItem": {"item": item, "location": {"index": _idx()}}}

def title_text(title, desc=""):
    item={"title": title, "description": desc, "textItem": {}}
    return {"createItem": {"item": item, "location": {"index": _idx()}}}

# Description first
call({"requests": [{"updateFormInfo": {"info": {"description": "Hi Ross, this is the easy fill-in form for the new Edgewood Art Village Independent Film Festival website. It is a work in progress, nothing here is final. Answer what you know, skip what you do not know yet, and write TBD where you are still deciding. It should take about 10 to 15 minutes. Your answers will go straight onto the test site. Thank you, Mike and Finch.", "title": "Edgewood Art Village Independent Film Festival - Info for the Website"}, "updateMask": "description"}}]})

batches = []

# Section 1
batches.append([
    page("1. Festival basics", "Start here. Just the name, the idea, and who it is for."),
    text("Your name", "So we know who filled this in.", paragraph=False, required=True),
    text("Best email for follow-up questions", "", paragraph=False),
    text("Best phone number (optional)", "", paragraph=False),
    choice("Is the festival name right?", "Edgewood Art Village Independent Film Festival", ["Yes, keep it exactly as is", "Yes, but I want a small change (tell us below)", "No, I want a different name (tell us below)"]),
    text("If you want a different name or a small change, what is it?", "", paragraph=False),
    text("Tagline, if you have one", "One short line, for example: Independent film under the lychee tree in Edgewood. Leave blank if not yet.", paragraph=False),
    text("What is this festival, in your own words?", "2 to 4 sentences is perfect. What happens, who comes, and why Edgewood?", paragraph=True),
    text("Who is this festival for?", "Filmmakers, neighbors, families, art lovers, visitors? Tell us who you want in the room.", paragraph=True),
    text("What makes it different from the Vero Beach Film Festival?", "So visitors do not confuse the two. What is special about Edgewood and this one?", paragraph=True),
])

# Section 2
batches.append([
    page("2. Dates and schedule", "Nothing is locked in. TBD is a fine answer everywhere here."),
    text("Preferred dates, or preferred month", "For example: Spring 2027, or a specific weekend if you have one in mind. Write TBD if not yet.", paragraph=False),
    choice("How many days should it run?", "", ["1 day", "2 days", "3 days", "4 days or more", "Not sure yet"]),
    choice("Which days of the week work best?", "", ["Friday to Sunday", "Saturday only", "Saturday and Sunday", "Weekdays", "Not sure yet"], qtype="CHECKBOX"),
    text("Opening night: what should happen?", "Film, music, food, welcome under the lychee tree? Leave blank if not yet.", paragraph=True),
    text("Closing night / awards: what should happen?", "", paragraph=True),
    text("Submission deadlines you have in mind", "Early, regular, late, notification date. Write TBD if not yet.", paragraph=True),
    text("When do you want to announce the dates?", "", paragraph=False),
])

# Section 3
batches.append([
    page("3. Venue and Edgewood", "Where people go, and what to expect when they get there."),
    text("Main screening location(s)", "Building, outdoor space, gallery, or street. Name as many as you have in mind.", paragraph=True),
    choice("Outdoor screenings?", "", ["Yes", "No", "Maybe / weather permitting", "Not sure yet"]),
    text("Address or area to list on the site", "For example: Edgewood, between 14th and 20th Ave and 18th and 20th St, Vero Beach. Add a street address only if you want it public.", paragraph=False),
    text("Parking, directions, and accessibility notes", "Where to park, wheelchair access, seating, restrooms, anything a visitor needs to know.", paragraph=True),
    text("Other Edgewood spots to feature", "Galleries, studios, cafes, murals, the lychee tree, alleyways. What should visitors walk to?", paragraph=True),
])

# Section 4
batches.append([
    page("4. Films and program", "What kinds of films, and how the program should feel."),
    choice("Film categories to include (tick all that apply)", "", ["Narrative feature", "Documentary feature", "Narrative short", "Documentary short", "Student film", "Local Florida film", "Animation", "Experimental", "Music video", "Other (tell us below)"], qtype="CHECKBOX"),
    text("Other categories, themes, or special programs", "For example: films about art, the lagoon, Florida stories, films made in Edgewood.", paragraph=True),
    choice("Roughly how many films?", "", ["Under 10", "10 to 20", "20 to 40", "40 or more", "Not sure yet"]),
    choice("Should local Edgewood / Vero filmmakers get priority?", "", ["Yes, local first", "Yes, a local spotlight section", "No special priority", "Not sure yet"]),
    text("Films, filmmakers, or titles already in mind", "Names and titles only, no need for full details yet.", paragraph=True),
    text("What should NOT be shown?", "Any content limits, for example family friendly only, no age limits, etc.", paragraph=True),
])

# Section 5
batches.append([
    page("5. Submissions: how filmmakers enter", "How a filmmaker gets their film to you."),
    choice("How should filmmakers submit?", "", ["FilmFreeway", "Email", "Google Form", "Not sure yet", "Other (tell us below)"]),
    text("Submission link, email, or FilmFreeway page", "Paste the link if you have it, or write TBD.", paragraph=False),
    text("Submission fees", "Free, or a fee per category? List amounts if you know them, or write TBD.", paragraph=True),
    text("Eligibility rules", "Year made, length limits, premiere status, Florida connection, anything that matters.", paragraph=True),
    text("What do filmmakers get if selected?", "Screening, laurels, awards, lodging, food, exposure? Write TBD if not yet.", paragraph=True),
])

# Section 6
batches.append([
    page("6. Tickets and audience", "Free, paid, or a mix?"),
    choice("Tickets: free or paid?", "", ["Free, all screenings", "Paid tickets", "Mix of free and paid", "Donation / pay what you can", "Not decided yet"]),
    text("Ticket and pass prices, if you know them", "Single screening, day pass, full festival pass. Write TBD if not yet.", paragraph=True),
    text("Where do people buy tickets?", "Link, box office, at the door? Write TBD if not yet.", paragraph=True),
    text("Any free community events?", "Opening party, workshops, panels, kids screening? List what you want.", paragraph=True),
])

# Section 7
batches.append([
    page("7. People: judges, hosts, volunteers", "Who is behind it, and who helps run it."),
    text("Judges / jury", "Names and a line about each, or write TBD / still to invite.", paragraph=True),
    text("Hosts, speakers, panelists, musicians", "Names and what they would do.", paragraph=True),
    text("Volunteers needed?", "How many, what jobs, and how do people sign up?", paragraph=True),
    text("Other key people to list on the site", "Co-founders, organizers, artists, community partners.", paragraph=True),
])

# Section 8
batches.append([
    page("8. Sponsors and partners", "Who is supporting it, and who should we ask?"),
    text("Sponsors already confirmed", "Business name, what they are giving, and their logo link if you have it.", paragraph=True),
    text("Sponsors to ask / wish list", "Businesses you want us to list as TBD, or to approach.", paragraph=True),
    text("Community partners", "Friends of the Vero Beach Art Village, galleries, schools, nonprofits, city, etc.", paragraph=True),
    text("Sponsor levels and what sponsors get", "For example: logo on site, name on screen, booth, tickets. Write TBD if not yet.", paragraph=True),
])

# Section 9
batches.append([
    page("9. Look, photos, and links", "So the site looks like Edgewood, not a generic festival template."),
    text("Colors, style, or mood you want", "Warm, mural colors, lychee tree green, night screening, etc. Or: use your judgment.", paragraph=True),
    text("Photos or video links to use", "Paste Google Drive, YouTube, Instagram, or website links. We can also use photos from rosspower.com.", paragraph=True),
    text("Logo: do you have one, or should we make a simple one for now?", "", paragraph=False),
    text("Website links to include", "rosspower.com, verobeachartvillage.com, edgewoodartvillage.org, your socials, anything else.", paragraph=True),
    text("Social media links", "Instagram, Facebook, YouTube, X, etc. Paste each on its own line.", paragraph=True),
])

# Section 10
batches.append([
    page("10. Anything else, and next steps", "Last page. Anything we missed?"),
    text("Anything else for the website?", "Stories, quotes, history of Edgewood, a welcome letter from you, anything.", paragraph=True),
    text("What should NOT go on the website?", "Private phone numbers, addresses, unfinished deals, anything to keep off.", paragraph=True),
    choice("Best way to reach you with follow-up questions", "", ["Email", "Phone call", "Text", "WhatsApp"]),
    choice("When you finish this form, what should we do next?", "", ["Build the draft site from my answers and send me the link to review", "Call me first before building anything new", "Just save my answers for now, I will add more later"]),
    text("Your name again, for the record (optional)", "Only if different from the top of the form.", paragraph=False),
])

for i, batch in enumerate(batches):
    print(f"--- batch {i+1}/{len(batches)} ---")
    call({"requests": batch, "includeFormInResponse": False})

print("DONE")
