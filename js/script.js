let List = document.querySelector(".placeholders");


const nft = new Map([
  [
    "l Lord Shore l ",
    "https://i.seadn.io/s/primary-drops/0x7de6f03b8b50b835f706e51a40b3224465802ddc/24038496:about:preview_media:69d0bd65-496b-4cd7-9dd2-5f1019508950.png?auto=format&w=1920",
  ],
  [
    "l Poison Creed l ",
    "https://i.seadn.io/s/primary-drops/0x7de6f03b8b50b835f706e51a40b3224465802ddc/24038496:about:preview_media:0c8d9521-4902-4d37-a4d6-d97177685c5c.png?auto=format&w=1920",
  ],
  [
    "l HoodRich l ",
    "https://i.seadn.io/s/primary-drops/0x7de6f03b8b50b835f706e51a40b3224465802ddc/24038496:about:preview_media:b3049eb3-02d4-4f53-92fc-6317500b69d2.png?auto=format&w=1920",
  ],
  [
    "l Mutant Ape l ",
    "https://lh3.googleusercontent.com/mFPMlmyrtbpa8v86ZcsxLmIhfLxukYqMkBrgTTFejvAIMoHh3Te5o74IGklMuZky6t58OLuLGRrXGAL0jIdsqmJwvZnJaOkIEXgLVg",
  ],
  [
    "l Mookie Ape l ",
    "https://pbs.twimg.com/media/FplEFDUWYAMYC4o?format=jpg&name=small",
  ],
  [
    "l Mootant Ape  l ",
    "https://i.seadn.io/gcs/files/347ae14a4f095f7b3f0e3db3364b6482.png?auto=format&w=1000",
  ],
  [
    "l Boy with glass l",
    "https://pbs.twimg.com/tweet_video_thumb/FMn3-ucXoAkIXZR?format=jpg&name=medium",
  ],
  [
    "l Boy in the rain l",
    "https://i.seadn.io/gae/ieWY1_O4ChrQ-bB38rgRK_57k1J-QLslUULDkTTi4tEx4-qm1crd-l48eCTawEFu8rMwTcqK2R8UDWNJIj9fljs5hM4D58AWk8ms3w?auto=format&w=1000",
  ],
  [
    "l Boy thinking l ",
    "https://i.seadn.io/gae/y7XQgnbK-nwPgNPHDdywMm-oPaIhmhaguOsluyLtcIkm76N9QAj5nfVdyDT90dOxglFQBd0p9edgnZokvjIz1vprZc74_cNlO2mOgQ?auto=format&w=1000",
  ],
  [
    "l Lazy Star l",
    "https://i.seadn.io/gae/SUA5piPTqIwPTy_HYuEQvQC-Daa3Wj6VRE3xp8elKGnWYpeqF5gQgmjbsFc9EIVF5LRAyehoUC6ZKeNOEenTprfW8ZfKYPR6_obV6Q?auto=format&w=1000",
  ],
  [
    "l Popstar Ape l",
    "https://i.seadn.io/gae/KXp_ie_Fdj5vxU97DTxuVUVypvK3jM3XtwvHD4mLZrf6ZoPrWxfajojT8-fp1cUnEmGOE8_IKMP8wtqu1SqC-cvoQQCnsYD-C97i?auto=format&w=1000",
  ],
  [
    "l Ape Rockstart l",
    "https://i.seadn.io/gae/bC-uZ99lTs02x1cyREqvWGq0xCD_qUZ_f4N4eZ1pNpCtWDKQERBgeAXykWSTnyubDNqJfSz-mhHrfniozFXQuOCX8yTWoIXyZKJG?auto=format&w=1000",
  ],
  [
    "l Tiger Warrior l",
    "https://i.seadn.io/gcs/files/17ce5b3323383cda1a3dde192043c3f0.png?auto=format&w=1000",
  ],
  [
    "l Azuki Mutant l",
    "https://i.seadn.io/gae/yWSf-wOpBjfvcb5yk6F2PLy8uulMdIWbPeOHOlIvBcHmrzy530aFhXZCUOfRhmmqMo8AtIJg-jovdGl42LWYkwPN7yy0-9uz1M4Lrg?auto=format&w=1000",
  ],
  [
    "l Azuki Demon l",
    "https://i.seadn.io/gae/mFXxj9eJ6Uhgj8LgwMmabDPAmElNhfSzssLy7L2mukFS0vF_suyPlFZYRY9_CJjk3eg7EqX3ln1-9inAz-9olkU0g1s4lds8R8_2?auto=format&w=1000",
  ],
  [
    "l Azuki CowDemon l",
    "https://i.seadn.io/gae/yGp5lwK0NQQz2hnok44L-tMupOX7yjVVzH6XM_yjeWedOdQ-OBygHzY92fxHo-7hq7F-omkX4-jM1U52wfBtyCMwnIYWBr0fkAp7Cw?auto=format&w=1000",
  ],
  [
    "l Azuki #3080 l",
    "https://i.seadn.io/gcs/files/adbe62d06161825171a13324da809873.png?auto=format&w=1000",
  ],
  [
    "l Azuki #6205 l",
    "https://i.seadn.io/gcs/files/aeb641972e46f3bb5fcb1e3624dae760.png?auto=format&w=1000",
  ],
  [
    "l Azuki #6625 l",
    "https://i.seadn.io/gcs/files/9a2c1a5aa009ef75f7193bb0b975ef79.png?auto=format&w=1000",
  ],
  [
    "l Azuki #6999 l",
    "https://i.seadn.io/gcs/files/2943d4aa27bfb8c8aedcbebce468a9f6.png?auto=format&w=1000",
  ],
  [
    "l Azuki #2543 l",
    "https://i.seadn.io/gcs/files/67c2b8cd473742efbb2e5112015ac74b.png?auto=format&w=1000",
  ],
    [
    "l Azuki #1983 l",
    "https://i.seadn.io/gcs/files/31e4829c1a6b200ec6114943fce3f334.png?auto=format&w=1000",
  ],
  [
    "l Azuki #1468 l",
    "https://i.seadn.io/gcs/files/c07c8176faecfe9175f5565f94f83ed6.png?auto=format&w=1000",
  ],
    [
    "l Azuki #9605 l",
    "https://i.seadn.io/gcs/files/b19b049f48777090ddc0cfb7ffc09d9f.png?auto=format&w=1000",
  ],
  [
    "l Ape Neon2 l",
    "https://i.seadn.io/gae/AApvn0q3jsq1j88IK_dvs3hhFaEwkAY7vi3wtk88fMDEKxixImmxnPiDWXp7wNc5EQeVKaQ-ga25xkFoL0uYlu_2tEERAX0IOjwoow?auto=format&w=1000",
  ],
  [
    "l Orange Cow l",
    "https://cdnb.artstation.com/p/assets/images/images/050/002/435/large/zivkho-20220529-150637.jpg?1653844216",
  ],
  [
    "l Deer NFT l",
    "https://cdna.artstation.com/p/assets/images/images/050/002/440/large/zivkho-20220529-150634.jpg?1653844219",
  ],
  [
    "l Gorilla NFT l",
    "https://cdna.artstation.com/p/assets/images/images/049/958/830/large/zivkho-img-20220527-wa0014.jpg?1653718986",
  ],
  [
    "l LGBT Dog l",
    "https://cdna.artstation.com/p/assets/images/images/050/241/724/large/zivkho-20220605-030828.jpg?1654396974",
  ],
  [
    "l Cirila`s Girl l",
    "https://cdna.artstation.com/p/assets/images/images/049/733/512/large/zivkho-screenshot-20220522-074555.jpg?1653204378",
  ],
  [
    "l White Cirila`s Girl l",
    "https://cdna.artstation.com/p/assets/images/images/049/845/684/large/zivkho-20220525-053628.jpg?1653458758",
  ],
  [
    "l Black Cirila`s Girl l",
    "https://cdnb.artstation.com/p/assets/images/images/049/734/409/large/zivkho-asa.jpg?1653207682",
  ],
  [
    "l Dark Masked l",
    "https://cdnb.artstation.com/p/assets/images/images/049/740/203/large/zivkho-screenshot-20220522-123958.jpg?1653222788",
  ],
  [
    "l Alien City l",
    "https://cdna.artstation.com/p/assets/images/images/049/740/208/large/zivkho-screenshot-20220522-123801.jpg?1653222798",
  ],
  [
    "l Lava Dragon l ",
    "https://cdnb.artstation.com/p/assets/images/images/054/161/847/large/kurtis-dawe-dragon-lava-advertising-openmouth-copy.jpg?1663882091",
  ],
  [
    "l Astro Picture l",
    "https://cdnb.artstation.com/p/assets/images/images/001/509/409/large/anthony-jones-0154-orange.jpg?1447706251",
  ],
  [
    "l Boy Elsa l",
    "https://cdnb.artstation.com/p/assets/images/images/023/720/053/large/danny-mac-final-render.jpg?1580141612",
  ],
  [
    "l Onion cowboy l",
    "https://cdna.artstation.com/p/assets/images/images/022/479/194/large/gregory-coelho-comp-001-1k.jpg?1575573404",
  ],
  [
    "l Dunk l ",
    "https://cdnb.artstation.com/p/assets/images/images/008/732/941/large/jianyi-han-dunk-b.jpg?1514942209",
  ],
]);

// script.js is also loaded on pages without the card list
if (List) nft.forEach((value, key,) => {
  List.innerHTML += `
    <div data-aos="fade-up" class="card_child">
    <img class="img_card card_img_is" src="${value}" alt="">
    <div>
        <div class="parent_child_card">
           <div>
                <h2 class="h2__title_card">${key}</h2>
            </div>
            <div class="info_catd">
                <span><img src="./img/ethereum-classic-(etc).png" alt=""></span>
                <span class="money_card">400ETH</span>
            </div>
        </div>
        <div class="parent_end_car">
            <div class="ending_card">
                <span class="ending_in_card">Ending In</span>
                <span class="time_card"><img class="clock_card" src="./img/clock.png" alt=""> 03:24:56</span>
            </div>
            <div>
            <a class="a_links" href="author.html"><button class="ordinarys">   Read Info </button></a>
            </div>
        </div>
    </div>
</div>

`;
});
