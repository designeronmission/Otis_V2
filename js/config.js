/* ===== EDIT YOUR LINKS HERE (full https:// addresses) ===== */
const SITE = {
  appUrl: '',          /* one link for both stores; also used for the QR code */
  iosUrl: '',          /* optional: App Store link */
  androidUrl: '',      /* optional: Google Play link */
  supportUrl: '',      /* contact page or mailto: link */
  supportHours: '',    /* e.g. "Monday to Friday, 9am to 6pm" */
  compatNote: '',      /* e.g. supported iOS and Android versions */
  privacyUrl: '', termsUrl: '',
  socials: {Instagram: '', Facebook: '', LinkedIn: ''}
};

/* ===== EDIT YOUR FOOTER HERE (each line is [name, full https:// link]) ===== */
const FOOTER_COMPANY = [
  ['About Us', '#about'],
  ['How it Works', '#how-it-works'],
  ['Benefits', '#benefits'],
  ['FAQs', '#faq'],
  ['Contact Us', '#contact.html'],
  ['Delete Account', '#delete-account.html']
];
const FOOTER_LEGAL = [
  ['Terms of Use', '#termsofuse.html'],
  ['Privacy Policy', '#privacypolicy.html'],
  ['Opt Out Request', '#opt_out_form.html'],
  ['California Privacy Policy', '#california_privacy_policy.html'],
  ['Cancellation Policy', '#cancellation_policy.html'],
  ['Cookie Policy', '#cookie_policy.html']
];
/* bottom-right links; leave a link empty and the name shows as plain text */
const FOOTER_BAR = [
  ['Terms of Use', '#termsofuse.html'],
  ['Privacy Policy', '#privacypolicy.html'],
  ['EWA Agreement', '#']
];
/* social icons (no text): paste your page links here, an empty one shows the icon without a link */
const FOOTER_SOCIALS = {Instagram: '', Facebook: '', X: '', YouTube: ''};

/* ===== EDIT YOUR PRICING HERE ===== */
const PRICING = {
  price: '$19.99',            /* monthly membership; also used in the FAQ answers */
  per: '/ month',             /* text shown after the price */
  includes: ['Earned Wage Access when you\u2019re eligible', 'Budgeting, savings goals and insights', 'Reminders', 'Member benefits'],
  small: 'The membership fee applies whether or not you use Earned Wage Access. An optional instant transfer carries a $2.00 fee; standard ACH transfers have no fee.'
};

/* ===== EDIT YOUR FAQ HERE =====
   Each category has a title and a list of [question, answer] pairs. Answers can use simple HTML.
   Shortcuts inside answers: {support} = your support link, {price} = the membership price. */
const FAQ = [
  {id: 'start', title: 'Getting Started', items: [
    ['What is Earned Wage Access?', `Earned Wage Access (EWA) lets you reach a portion of the pay you have already earned in the current pay period, before your pay date. It is your own earned money made available sooner, and Otis shows you the amount and any fee before you confirm.`],
    ['How does Otis work?', `Link the bank account that receives your pay. Otis looks at your recent income and account activity to check eligibility and estimate your earned wages. Your available amount then appears in the app, and you decide how much to access.`],
    ['Who can use Otis?', `Earned Wage Access is for eligible consumers in supported locations. Eligibility, and how much is available to you, depends on a review of your income and account information. Access and funding are not guaranteed.`],
    ['Does my employer need to take part?', `No. Otis does not require employer payroll integration. Your available amount is based on activity in the bank account you link.`]
  ]},
  {id: 'limits', title: 'Available Amount & Limits', items: [
    ['How is my available amount worked out?', `When you securely link your bank account, Otis reviews recent statement activity to identify your earned wages, then sets what you can access within your earnings limit. Your starting step is shown in the app.`],
    ['How does my earnings limit grow?', `Your limit moves up one step at a time (for example, from $50 to $75). Once you settle in full on your scheduled date, the next step opens. At your top step, continued on-time settlements may lead to higher limits in future. Your own path is always visible in the app.`],
    ['Why did my available amount change, or show $0?', `Your available amount follows your pay and account activity. It can change when a deposit is smaller, late or missing, when your bank connection needs attention, or when your pay schedule changes. If it still looks wrong, <a href="{support}">contact support</a>.`]
  ]},
  {id: 'money', title: 'Receiving Your Money', items: [
    ['How quickly will the money arrive?', `You choose at the time you confirm. Instant transfer carries a $2.00 fee and typically lands within minutes. Standard ACH has no fee and takes 2–3 business days. Bank timing, weekends and cut-off times can add time. If a transfer is taking longer than expected, <a href="{support}">contact support</a>.`],
    ['What does Otis cost?', `Membership is {price} a month. An optional instant transfer costs $2.00, and standard ACH transfers have no fee. Fees and transfer options are shown before you confirm.`]
  ]},
  {id: 'settle', title: 'Settlement', items: [
    ['How do I settle what I have accessed?', `On your scheduled settlement date, the amount due is collected from your linked bank account. You can also settle early in the app, and your Settlement History keeps a record of each one.`],
    ['What if a scheduled settlement doesn’t go through?', `Otis adds no extra charges and does not send the amount to collections. Your next access is paused until the amount is settled, which you can do in the app or with help from <a href="{support}">support</a>.`],
    ['My bank charged me a fee around a settlement. What can I do?', `Please <a href="{support}">contact support</a> with the date and amount of the charge so we can look into it.`],
    ['Why is the amount collected different from what I expected?', `Your settlement date and the amount pending settlement are shown in the app. If what was collected doesn’t match, <a href="{support}">contact support</a> and we will review it with you.`]
  ]},
  {id: 'budget', title: 'Budgeting & Goals', items: [
    ['How does Otis follow my spending?', `Otis uses your transaction data to show where your money goes. You can set a budget for Bills, Needs and Wants and watch your progress through the month.`],
    ['What does “Left to Spend” mean?', `It is what remains of your planned budget as you spend. Pending or delayed transactions can affect the figure.`],
    ['Why don’t my balances match my bank?', `Pending transactions or a delay in refreshing your bank connection can cause differences. Your bank’s own balance is always the official one.`],
    ['Do savings goals move my money?', `No. Goals are a tracker. You record what you have set aside toward each goal and can update it whenever you like.`]
  ]},
  {id: 'member', title: 'Membership & Billing', items: [
    ['Do I need a membership?', `Otis is free to download, and you can browse the member benefits marketplace without joining. A {price} monthly membership turns on Earned Wage Access (when you’re eligible) along with budgeting, savings goals, insights and reminders. The membership fee applies whether or not you use Earned Wage Access.`],
    ['What does my membership include?', `Earned Wage Access when you’re eligible, a monthly budget, savings goals, financial health insights, reminders and your member benefits.`],
    ['When and how am I charged?', `Your {price} membership is billed monthly. You can see your charge date and payment method under Membership in the app.`],
    ['Can I move to a free plan?', `Otis is free to download and you can browse marketplace benefits without a membership. To change your membership, <a href="{support}">contact support</a>.`],
    ['I was charged and don’t think I should have been.', `Please <a href="{support}">contact support</a> with the date and amount of the charge, and we will review it.`],
    ['Can I browse the benefits marketplace without a membership?', `Yes. You can look through available offers and read their descriptions without joining. Member benefits are included with an active Otis membership.`]
  ]},
  {id: 'bank', title: 'Bank & Income', items: [
    ['Why can’t I connect my bank?', `Sign in with your online banking login (not your card PIN) and enter any verification code your bank sends. If it still won’t connect, <a href="{support}">contact support</a> and tell us your bank’s name.`],
    ['How is my information protected?', `Otis uses industry-standard encryption and security safeguards designed to protect your personal and financial information.`],
    ['My job or pay schedule changed. What should I do?', `Make sure the account where your new pay arrives is the one linked to Otis. Your available amount may change as a result. If you need a hand, <a href="{support}">contact support</a>.`]
  ]},
  {id: 'cancel', title: 'Cancelling & Closing', items: [
    ['How do I cancel my membership?', `Contact our support team at any time. Cancellation takes effect at the end of your current billing cycle, and you keep your member features until then. Any amount pending settlement must be settled before your account can be closed.`],
    ['Do I get a refund if I cancel mid-month?', `Membership fees are not refunded for partial months. Once you cancel, you will not be billed again. If you think you were charged in error, <a href="{support}">contact support</a>.`],
    ['How do I close my account for good?', `<a href="{support}">Contact support</a> with your request. We will verify your identity and confirm that nothing is pending settlement. Once closed, your account cannot be restored, and saved preferences and goals are removed.`],
    ['Can I delete my data without closing my account?', `You can ask us to delete certain personal data by <a href="{support}">contacting support</a>. Some data may be kept where the law requires it, and full account closure may be needed to remove all personal information.`]
  ]},
  {id: 'problems', title: 'Problems & Complaints', items: [
    ['How do I file a complaint?', `<a href="{support}">Contact support</a> and share as much detail as you can, such as dates, amounts and screenshots. We aim to acknowledge complaints promptly and work toward a fair outcome.`],
    ['How long does a complaint take to resolve?', `We aim to respond within 5–10 business days. Complex cases can take longer, and we will keep you updated. If you haven’t heard from us after 10 business days, please follow up with support.`],
    ['What should I do if I suspect fraud?', `<a href="{support}">Contact support</a> right away and let your bank know too. Change your password and keep a close eye on your account activity until it is resolved.`],
    ['What if I’m finding it hard to cover my bills?', `Please <a href="{support}">contact support</a> so we can talk through your situation and any options available to you. A nonprofit financial counseling organization can also offer free or low-cost guidance.`]
  ]},
  {id: 'account', title: 'Account & Sign-in', items: [
    ['How do I reset my password?', `Choose “Forgot Password” on the sign-in screen and follow the email we send. Reset links expire after a short time. If nothing arrives, check your spam folder or <a href="{support}">contact support</a>.`],
    ['How do I update my personal details?', `Most details, such as your address, phone number and email, can be changed under Settings in the app. For a change to your legal name or Social Security number, <a href="{support}">contact support</a>, as extra verification may be needed.`],
    ['What if I’m locked out?', `Several failed sign-in attempts can lock an account for a short while. Wait a few minutes and try again, or reset your password. If you are still locked out, <a href="{support}">contact support</a>; we may need to verify your identity first.`],
    ['How can I keep my account safe?', `Use a strong, unique password, turn on any two-factor sign-in available, never share your login details and sign out on shared devices. Otis adds encryption, secure sign-in and ongoing monitoring on its side.`],
    ['I see a transaction I don’t recognize.', `Please <a href="{support}">contact support</a> straight away and tell your bank as well.`],
    ['How do I reach a real person?', `Use the contact details on our <a href="{support}">Contact page</a>. Our team answers Monday to Friday, 9:00 AM to 6:00 PM CT.`]
  ]}
];
const IMG = {
  /* ===== EDIT YOUR IMAGES HERE =====
     Every image on the page is listed here. To change one, either replace the file in the
     assets folder (keep the same file name), or type the new file name below.
     See README.txt for the size of each image and where it appears. */
  logo: 'assets/logo.webp',
  logo_ar: 0.6538461538461539,   /* logo height divided by width. Change it if your logo has a different shape */

  /* phone screens (3D phone, showcase) */
  dash: 'assets/phone-dashboard.webp',
  insights: 'assets/phone-insights.webp',
  budget: 'assets/phone-budget.webp',
  goals: 'assets/phone-goals.webp',
  offers: 'assets/phone-offers.webp',

  /* feature cards and score section */
  c_limit: 'assets/card-limit.webp',
  c_ladder: 'assets/card-limit-path.webp',
  c_actions: 'assets/card-actions.webp',
  c_cash: 'assets/card-cash.webp',
  c_health: 'assets/card-health.webp',
  c_gauge: 'assets/card-credit-gauge.webp',
  c_bars: 'assets/card-score-bars.webp',
  c_budget: 'assets/card-budget.webp',
  c_goals: 'assets/card-goals.webp',
  c_offers: 'assets/card-offers.webp',

  /* avatars */
  av1: 'assets/avatar-1.webp',
  av2: 'assets/avatar-2.webp',
  av3: 'assets/avatar-3.png',
  av4: 'assets/avatar-4.png',
  av5: 'assets/avatar-5.png',

  /* tablet, flip and fold stages */
  tablet: 'assets/tablet-dashboard.webp',
  f_dash: 'assets/flip-dashboard.webp',        /* flip stage screen, and the fold stage cover screen */
  f_open: 'assets/fold-open-dashboard.webp',   /* fold stage: the full inner screen when unfolded */
  f_goals: 'assets/spare-goals.webp',
};

/* ===== EDIT THE DEVICE CAPTIONS HERE =====
   The small caption under the flip, fold and tablet while you scroll.
   Each line is [how far along the animation (0 to 1), caption]. The last line uses 2 so it always matches. */
const STAGE_STATES = {
  flip: [[.04, 'Closed: Otis on the cover'], [.97, 'Flex mode: dashboard half open'], [2, 'Fully open: your full dashboard']],
  fold: [[.04, 'Folded: cover screen'], [.97, 'Unfolding'], [2, 'Unfolded: your full dashboard']],
  tablet: [[.08, 'Lying flat'], [.35, 'Lifting up'], [2, 'Limit, Score and Menu lifted apart']]
};
