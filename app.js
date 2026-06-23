new Vue({
  el: "#vue-app",
  data: {
    name: "",
    age: "",
    job: "FrontendDV",
    website: "https://www.youtube.com/@RAJABOV-OFFICIAL",
    x: 0,
    y: 0,
    error: false,
    success: false,
    characters: ["Mario", "Luigi", "Yoshi", "Bowser"],
    ninjas: [
      { name: "Ryu", age: 25 },
      { name: "Yoshi", age: 35 },
      { name: "Ken", age: 55 },
    ],
  },

  methods: {
    greet: function (time) {
      return "Good" + " " + time + " " + this.name;
    },
    add: function (inc) {
      this.age += inc;
    },
    subtract: function (dec) {
      this.age -= dec;
    },
    updateXY: function (event) {
      this.x = event.offsetX;
      this.y = event.offsetY;
    },
    click: function () {
      alert("You clicked me");
    },
    logName: function () {
      console.log("you entered your name");
    },
    logAge: function () {
      console.log("you entered your age");
    },
  },
});
