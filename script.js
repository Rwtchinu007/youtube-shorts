const reels = [
  {
    ismuted: true,
    userPfp: "https://randomuser.me/api/portraits/men/11.jpg",
    username: "speedster_01",
    isLiked: false,
    likeCounts: 1290,
    isFollowed: true,
    commentCount: 87,
    shareCount: 34,
    video: "./videos/video1.mp4",
    captionsWithHashtags: "Speed meets style. #CarShorts #FastLife #AutoVibes",
  },
  {
    ismuted: true,
    userPfp: "https://randomuser.me/api/portraits/women/22.jpg",
    username: "urban.drive",
    isLiked: true,
    likeCounts: 3120,
    isFollowed: false,
    commentCount: 152,
    shareCount: 64,
    video: "./videos/video2.mp4",
    captionsWithHashtags:
      "City lights, clean rides. #UrbanCars #NightVibes #DriveMode",
  },
  {
    ismuted: true,
    userPfp: "https://randomuser.me/api/portraits/men/33.jpg",
    username: "garage_god",
    isLiked: false,
    likeCounts: 950,
    isFollowed: true,
    commentCount: 44,
    shareCount: 12,
    video: "./videos/video3.mp4",
    captionsWithHashtags: "Garage days. #CarMods #AutoLife #CustomBuilds",
  },
  {
    ismuted: true,
    userPfp: "https://randomuser.me/api/portraits/women/44.jpg",
    username: "ridequeen",
    isLiked: true,
    likeCounts: 5640,
    isFollowed: true,
    commentCount: 210,
    shareCount: 89,
    video: "./videos/video4.mp4",
    captionsWithHashtags:
      "Smooth like butter. #LuxuryCars #DriveAesthetic #CarGoals",
  },
  {
    ismuted: true,
    userPfp: "https://randomuser.me/api/portraits/men/55.jpg",
    username: "boosted_boy",
    isLiked: false,
    likeCounts: 2070,
    isFollowed: false,
    commentCount: 76,
    shareCount: 29,
    video: "./videos/video5.mp4",
    captionsWithHashtags: "Turbo vibes only. #BoostLife #CarAddict #VroomVroom",
  },
  {
    ismuted: true,
    userPfp: "https://randomuser.me/api/portraits/women/66.jpg",
    username: "wheelwiz",
    isLiked: true,
    likeCounts: 4410,
    isFollowed: false,
    commentCount: 134,
    shareCount: 52,
    video: "./videos/video6.mp4",
    captionsWithHashtags: "Rolling clean. #WheelPorn #AutoShots #CleanDrive",
  },
  {
    ismuted: true,
    userPfp: "https://randomuser.me/api/portraits/men/77.jpg",
    username: "nightshift_driver",
    isLiked: false,
    likeCounts: 1840,
    isFollowed: true,
    commentCount: 65,
    shareCount: 23,
    video: "./videos/video7.mp4",
    captionsWithHashtags:
      "Night drives hit different. #NightRide #CarVibes #DriveMore",
  },
  {
    ismuted: true,
    userPfp: "https://randomuser.me/api/portraits/women/88.jpg",
    username: "aesthetic_miles",
    isLiked: true,
    likeCounts: 3590,
    isFollowed: true,
    commentCount: 141,
    shareCount: 48,
    video: "./videos/video8.mp4",
    captionsWithHashtags:
      "Aesthetic on wheels. #CarAesthetic #DailyDrive #AutoMood",
  },
  {
    ismuted: true,
    userPfp: "https://randomuser.me/api/portraits/men/99.jpg",
    username: "gearhead_x",
    isLiked: false,
    likeCounts: 1190,
    isFollowed: false,
    commentCount: 38,
    shareCount: 14,
    video: "./videos/video9.mp4",
    captionsWithHashtags: "Gear up. #EngineRoar #CarCommunity #SpeedRun",
  },
  {
    ismuted: true,
    userPfp: "https://randomuser.me/api/portraits/women/12.jpg",
    username: "motion.muse",
    isLiked: true,
    likeCounts: 4890,
    isFollowed: true,
    commentCount: 173,
    shareCount: 55,
    video: "./videos/video10.mp4",
    captionsWithHashtags:
      "Chasing moments, one mile at a time. #CarJourney #RideVibes #AutoFlow",
  },
];

var allReels = document.querySelector(".all-reels");

function addData() {
  var sum = "";
  reels.forEach(function (elem, idx) {
    // console.log(idx);
    sum =
      sum +
      `<div class="reel">
          <video autoplay loop ${elem.ismuted ? "muted" : ""} src="${
        elem.video
      }"></video>
           <div class="mute" id=${idx}><h4>${
        elem.ismuted
          ? '<i class="ri-volume-mute-line"></i>'
          : '<i class="ri-volume-up-line"></i>'
      }</h4></div>
            <div class="bottom">
              <div class="user">
                <img
                  src="${elem.userPfp}"
                  alt=""
                />

                <h4>@${elem.username}</h4>
                <button id=${idx} class="meow">${
        elem.isFollowed ? "Following" : "Follow"
      }</button>
              </div>
              <h3>
                ${elem.captionsWithHashtags}
              </h3>
            </div>
            <div class="right">
              <div id=${idx} class="like">
                <h4>${
                  elem.isLiked
                    ? '<i id="redlike" class="ri-heart-3-fill"></i>'
                    : '<i class="ri-heart-3-line"></i>'
                }</h4>
                <span>${elem.likeCounts}</span>
              </div>
              <div class="comment">
                <h4><i class="ri-chat-3-line"></i></h4>
                <span>${elem.commentCount}</span>
              </div>
              <div class="share">
                <h4><i class="ri-share-forward-line"></i></h4>
                <span>${elem.shareCount}</span>
              </div>
              <div class="menu">
                <h4><i class="ri-more-2-line"></i></h4>
              </div>
            </div>
          </div>`;
  });
  allReels.innerHTML = sum;
}

addData();
allReels.addEventListener("click", function (dets) {
  if (dets.target.className == "like") {
    if (!reels[dets.target.id].isLiked) {
      reels[dets.target.id].likeCounts++;
      reels[dets.target.id].isLiked = true;
    } else {
      reels[dets.target.id].likeCounts--;
      reels[dets.target.id].isLiked = false;
    }
    addData();
  }
  if (dets.target.className == "meow") {
    if (!reels[dets.target.id].isFollowed) {
      reels[dets.target.id].isFollowed = true;
    } else {
      reels[dets.target.id].isFollowed = false;
    }
    addData();
  }
  if (dets.target.className == "mute") {
    if (reels[dets.target.id].ismuted) {
      reels[dets.target.id].ismuted = false;
    } else {
      reels[dets.target.id].ismuted = true;
    }
    addData();
  }
});
console.log(reels);
