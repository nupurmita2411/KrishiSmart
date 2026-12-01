/* KrishiSmart website - ABOUT page (description of the project) */

Object.assign(I18N.en, {
  navAbout: "About",
  aboutTitle: "About KrishiSmart",
  aboutIntro: "KrishiSmart is a web platform that helps farmers in Bangladesh find crop leaf diseases early and check daily market prices. It was built as a CSE 451 project at Independent University, Bangladesh.",
  aboutProblemTitle: "Why we built it",
  aboutProblem: "Many farmers find a plant disease only after it has spread, and they often do not know the fair market price, so they depend on middlemen. KrishiSmart puts both kinds of help in one simple website.",
  aboutDoTitle: "What you can do",
  feat1: "Upload a leaf photo and get the disease name, symptoms and what to do",
  feat2: "See how sure the AI is, and get a clear warning when it is not sure",
  feat3: "Compare daily market prices by crop and market",
  feat4: "Keep a history of all your past photos and results",
  feat5: "Use the site in English or Bangla, on a phone or a computer",
  feat6: "Admins can update prices, remedies and users",
  aboutHowTitle: "How the AI works",
  aboutHow: "A convolutional neural network (MobileNetV2) was trained on thousands of labelled leaf photos. When you upload a photo, it is resized and the model gives a probability for each disease. If the top probability is below 70%, the app says it is not sure.",
  mModel: "Model",
  mCrops: "Crops",
  mClasses: "Diseases covered",
  mData: "Training data",
  mAcc: "Test accuracy",
  aboutLimitsTitle: "Please remember",
  lim1: "The model learned from clean dataset photos, so real field photos may give lower accuracy.",
  lim2: "Only rice and potato are covered, with 7 classes in total.",
  lim3: "Prices are entered by the admin and are not live market data.",
  lim4: "The advice is general. For medicine and doses, ask an agriculture officer.",
  aboutTeamTitle: "Team",
  aboutCourse: "CSE 451 · Independent University, Bangladesh · Autumn 2026",
});
Object.assign(I18N.bn, {
  navAbout: "পরিচিতি",
  aboutTitle: "কৃষিস্মার্ট পরিচিতি",
  aboutIntro: "কৃষিস্মার্ট একটি ওয়েব প্ল্যাটফর্ম, যা বাংলাদেশের কৃষকদের ফসলের পাতার রোগ আগেভাগে শনাক্ত করতে এবং দৈনিক বাজারদর দেখতে সাহায্য করে। এটি ইন্ডিপেনডেন্ট ইউনিভার্সিটি, বাংলাদেশের CSE 451 কোর্সের প্রকল্প হিসেবে তৈরি।",
  aboutProblemTitle: "কেন তৈরি করা হলো",
  aboutProblem: "অনেক কৃষক রোগ ছড়িয়ে পড়ার পর তা বুঝতে পারেন, আবার ন্যায্য বাজারদর না জানায় মধ্যস্বত্বভোগীদের ওপর নির্ভর করেন। কৃষিস্মার্ট এই দুই ধরনের সাহায্য একটি সহজ ওয়েবসাইটে একসঙ্গে দেয়।",
  aboutDoTitle: "আপনি যা করতে পারবেন",
  feat1: "পাতার ছবি দিয়ে রোগের নাম, লক্ষণ ও করণীয় জানুন",
  feat2: "এআই কতটা নিশ্চিত তা দেখুন, নিশ্চিত না হলে স্পষ্ট সতর্কবার্তা পান",
  feat3: "ফসল ও বাজার অনুযায়ী দৈনিক দাম তুলনা করুন",
  feat4: "আগের সব ছবি ও ফলাফলের ইতিহাস রাখুন",
  feat5: "ফোন বা কম্পিউটারে ইংরেজি বা বাংলায় ব্যবহার করুন",
  feat6: "অ্যাডমিন দাম, করণীয় ও ব্যবহারকারী হালনাগাদ করতে পারেন",
  aboutHowTitle: "এআই কীভাবে কাজ করে",
  aboutHow: "হাজার হাজার লেবেলযুক্ত পাতার ছবি দিয়ে একটি কনভোলিউশনাল নিউরাল নেটওয়ার্ক (MobileNetV2) প্রশিক্ষণ দেওয়া হয়েছে। আপনি ছবি দিলে সেটি ছোট করা হয় এবং মডেল প্রতিটি রোগের সম্ভাবনা বের করে। সর্বোচ্চ সম্ভাবনা ৭০% এর নিচে হলে অ্যাপ জানায় যে সে নিশ্চিত নয়।",
  mModel: "মডেল",
  mCrops: "ফসল",
  mClasses: "রোগের ধরন",
  mData: "প্রশিক্ষণের তথ্য",
  mAcc: "পরীক্ষায় নির্ভুলতা",
  aboutLimitsTitle: "মনে রাখবেন",
  lim1: "মডেলটি পরিষ্কার ডেটাসেটের ছবি থেকে শিখেছে, তাই মাঠের আসল ছবিতে নির্ভুলতা কম হতে পারে।",
  lim2: "শুধু ধান ও আলু আছে, মোট ৭টি শ্রেণি।",
  lim3: "দাম অ্যাডমিন নিজে দেন, এগুলো সরাসরি বাজারের তথ্য নয়।",
  lim4: "পরামর্শটি সাধারণ। ওষুধ ও মাত্রার জন্য কৃষি কর্মকর্তার পরামর্শ নিন।",
  aboutTeamTitle: "দল",
  aboutCourse: "CSE 451 · ইন্ডিপেনডেন্ট ইউনিভার্সিটি, বাংলাদেশ · অটাম ২০২৬",
});

function renderAbout() {
  const rows = [
    [t("mModel"), "MobileNetV2 (CNN, transfer learning)"],
    [t("mCrops"), state.lang === "bn" ? "ধান, আলু" : "Rice, Potato"],
    [t("mData"), "Rice Leaf Disease Image Samples; Potato Disease Leaf Dataset (PLD)"],
    [t("mAcc"), SITE.accuracy],
  ];
  $("#app").innerHTML = `
  <div class="page rise">
    <h2>${t("aboutTitle")}</h2>
    <p class="lead">${t("aboutIntro")}</p>

    <div class="aboutgrid">
      <div class="panel"><h3>${t("aboutProblemTitle")}</h3><p>${t("aboutProblem")}</p></div>
      <div class="panel"><h3>${t("aboutHowTitle")}</h3><p>${t("aboutHow")}</p></div>
    </div>

    <h3 class="sec">${t("aboutDoTitle")}</h3>
    <div class="features">
      ${[1, 2, 3, 4, 5, 6].map((n) => `<div class="feature"><span class="tick" aria-hidden="true"></span><p>${t("feat" + n)}</p></div>`).join("")}
    </div>

    <h3 class="sec">${t("mClasses")}</h3>
    <div class="chips">
      ${CLASS_LIST.map(([c, d, label]) => `<span class="chip ${d === "Healthy" ? "good" : ""}">${esc(cName(c))} · ${esc(state.lang === "bn" ? (DISEASE_BN[label] || d) : d)}</span>`).join("")}
    </div>

    <div class="tablewrap" style="margin-top:1.4rem"><table class="kv"><tbody>
      ${rows.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}
    </tbody></table></div>

    <div class="note warn" style="margin-top:1.4rem"><h3>${t("aboutLimitsTitle")}</h3>
      <ul>${[1, 2, 3, 4].map((n) => `<li>${t("lim" + n)}</li>`).join("")}</ul></div>

    <h3 class="sec">${t("aboutTeamTitle")}</h3>
    <div class="team">
      ${SITE.team.map(([n, id]) => `<div class="member"><b>${esc(n)}</b><small>${esc(id)}</small></div>`).join("")}
    </div>
    <p class="lead" style="margin-top:1rem">${t("aboutCourse")}</p>
  </div>`;
}


registerPage({ id: "about", navKey: "navAbout", order: 90, render: renderAbout });
