# Talash (تلاش) - Lost and Found Portal for University Campus

**Find it. Claim it. Get it back.**

A website for an HCI course project. Students report lost items, list found items and claim items by answering a private question. Campus staff approve or reject claims.

Built with plain **HTML, CSS and JavaScript**. There is no backend and no installation. Everything is saved in the browser (localStorage).

## How to run it in VS Code

1. Unzip the folder `Shiza_FA24B1CS066_Website`.
2. Open **Visual Studio Code**. Click **File**, then **Open Folder**, and choose the unzipped folder.
3. Click the **Extensions** icon on the left (four squares), search for **Live Server**, and click **Install**.
4. In the Explorer on the left, right-click **index.html** and choose **Open with Live Server**.
5. The website opens in your browser.

No Live Server? You can also double-click `index.html` in File Explorer. It works the same way.

Internet is needed only to load the Poppins and Inter fonts from Google Fonts. Without internet the website still works with standard fonts.

## Demo accounts

| Role | Email | Password |
|---|---|---|
| Student | student@uni.edu.pk | talash123 |
| Staff (admin) | admin@uni.edu.pk | admin123 |

The login page has buttons that fill these in for you. You can also sign up with any email that ends in `.edu.pk`.

## The 11 pages

| Page | File |
|---|---|
| Home | index.html |
| Sign up | signup.html |
| Log in | login.html |
| Browse and search | browse.html |
| Item details | item.html |
| Report lost item | report-lost.html |
| Report found item | report-found.html |
| Claim an item | claim.html |
| My dashboard | dashboard.html |
| Staff panel (admin) | admin.html |
| About and pricing | about.html |

## Two task flows to test

**Flow 1: claim a found item**
Log in as the student, then Home, then search "wallet", open **Black leather wallet**, click **Claim this item**, answer **blue**, tick the box, click **Review claim**, then **Send claim**. The dashboard shows the claim as **Pending**.
To finish the story: log in as staff, open the Staff panel, approve the claim, then log in as the student again. The dashboard shows **Approved** with the pick-up details.

**Flow 2: report a lost item**
Log in as the student, then Home, then **Report a lost item**, fill in the form and submit. A confirmation appears and the dashboard shows the report as **Searching**.

## HCI features

- Same header, footer, colours and fonts on every page (consistency)
- Messages after every action (feedback)
- Required fields, clear error messages, date limits, and a confirmation box before sending a claim (error prevention)
- Status badges with an icon and a word: Available, Reserved, Searching, Pending, Approved, Rejected, Returned (visibility of status)
- Back buttons, a menu that shows the current page, and a menu button on phones (easy navigation)
- Private details of an item stay hidden until a claim is approved (privacy)
- All colours pass the 4.5:1 contrast rule, body text is 16 px or bigger, and buttons are at least 44 px tall
- Visible keyboard focus, a "Skip to main content" link, text labels on all icons, and alt text for pictures
- Works on phone and laptop

## Folder structure

```
Shiza_FA24B1CS066_Website
  index.html, signup.html, login.html, browse.html, item.html,
  report-lost.html, report-found.html, claim.html, dashboard.html,
  admin.html, about.html
  css/style.css      all styles and colours (look at the :root part first)
  js/data.js         sample data and storage keys
  js/common.js       helper functions used by every page
```

## Good to know

- This is a student project. Passwords are saved as plain text in the browser, which is only acceptable for a demo. A real product would use a secure server.
- Item pictures are emoji placeholders.
- To start again with the sample data, open the dashboard and click **Reset demo data**.
