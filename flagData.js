// State flag data with SVG flag URLs and hints
const stateFlags = [
    {
        state: "Alabama",
        flag: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Flag_of_Alabama.svg",
        hint: "This flag features a red St. Andrew's cross on a white field, similar to the Confederate battle flag design."
    },
    {
        state: "Alaska",
        flag: "https://upload.wikimedia.org/wikipedia/commons/e/e6/Flag_of_Alaska.svg",
        hint: "This flag shows the Big Dipper constellation and the North Star on a dark blue field."
    },
    {
        state: "Arizona",
        flag: "https://upload.wikimedia.org/wikipedia/commons/9/9d/Flag_of_Arizona.svg",
        hint: "This flag features a copper star and rays of red and yellow, representing the state's copper mining heritage."
    },
    {
        state: "Arkansas",
        flag: "https://upload.wikimedia.org/wikipedia/commons/9/9d/Flag_of_Arkansas.svg",
        hint: "This flag has a red field with a white diamond containing blue stars and the state name."
    },
    {
        state: "California",
        flag: "https://upload.wikimedia.org/wikipedia/commons/0/01/Flag_of_California.svg",
        hint: "This flag features a grizzly bear and a red stripe, known as the 'Bear Flag Republic'."
    },
    {
        state: "Colorado",
        flag: "https://upload.wikimedia.org/wikipedia/commons/4/46/Flag_of_Colorado.svg",
        hint: "This flag has three horizontal stripes and a circular red 'C' with a golden disk inside."
    },
    {
        state: "Connecticut",
        flag: "https://upload.wikimedia.org/wikipedia/commons/9/96/Flag_of_Connecticut.svg",
        hint: "This flag features a blue field with the state coat of arms showing three grapevines."
    },
    {
        state: "Delaware",
        flag: "https://upload.wikimedia.org/wikipedia/commons/c/c6/Flag_of_Delaware.svg",
        hint: "This flag has a colonial blue field with a buff-colored diamond containing the state coat of arms."
    },
    {
        state: "Florida",
        flag: "https://upload.wikimedia.org/wikipedia/commons/f/f7/Flag_of_Florida.svg",
        hint: "This flag features a red St. Andrew's cross on white with the state seal in the center."
    },
    {
        state: "Georgia",
        flag: "https://upload.wikimedia.org/wikipedia/commons/5/54/Flag_of_Georgia_%28U.S._state%29.svg",
        hint: "This flag resembles the first Confederate flag with three stripes and a blue canton containing the state coat of arms."
    },
    {
        state: "Hawaii",
        flag: "https://upload.wikimedia.org/wikipedia/commons/e/ef/Flag_of_Hawaii.svg",
        hint: "This flag uniquely features the British Union Jack in the corner with eight horizontal stripes."
    },
    {
        state: "Idaho",
        flag: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Flag_of_Idaho.svg",
        hint: "This flag has a blue field with the state seal and the word 'Idaho' below it."
    },
    {
        state: "Illinois",
        flag: "https://upload.wikimedia.org/wikipedia/commons/0/01/Flag_of_Illinois.svg",
        hint: "This flag features a white field with the state seal showing an eagle holding a banner."
    },
    {
        state: "Indiana",
        flag: "https://upload.wikimedia.org/wikipedia/commons/a/ac/Flag_of_Indiana.svg",
        hint: "This flag has a blue field with a golden torch surrounded by stars representing the original 13 states plus Indiana."
    },
    {
        state: "Iowa",
        flag: "https://upload.wikimedia.org/wikipedia/commons/a/aa/Flag_of_Iowa.svg",
        hint: "This flag features three vertical stripes (blue, white, red) with an eagle carrying a banner."
    },
    {
        state: "Kansas",
        flag: "https://upload.wikimedia.org/wikipedia/commons/d/da/Flag_of_Kansas.svg",
        hint: "This flag has a blue field with the state seal and a sunflower above the word 'Kansas'."
    },
    {
        state: "Kentucky",
        flag: "https://upload.wikimedia.org/wikipedia/commons/8/8d/Flag_of_Kentucky.svg",
        hint: "This flag features a blue field with the state seal showing two men shaking hands."
    },
    {
        state: "Louisiana",
        flag: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Flag_of_Louisiana.svg",
        hint: "This flag has a blue field with a white pelican feeding its young, the state bird."
    },
    {
        state: "Maine",
        flag: "https://upload.wikimedia.org/wikipedia/commons/3/35/Flag_of_Maine.svg",
        hint: "This flag features a blue field with the state coat of arms showing a pine tree and moose."
    },
    {
        state: "Maryland",
        flag: "https://upload.wikimedia.org/wikipedia/commons/a/a0/Flag_of_Maryland.svg",
        hint: "This distinctive flag features the heraldic colors and patterns of the Calvert and Crossland families."
    },
    {
        state: "Massachusetts",
        flag: "https://upload.wikimedia.org/wikipedia/commons/f/f2/Flag_of_Massachusetts.svg",
        hint: "This flag has a white field with the state coat of arms featuring a Native American and a blue shield."
    },
    {
        state: "Michigan",
        flag: "https://upload.wikimedia.org/wikipedia/commons/b/b5/Flag_of_Michigan.svg",
        hint: "This flag features a blue field with the state coat of arms showing an eagle and two animals."
    },
    {
        state: "Minnesota",
        flag: "https://upload.wikimedia.org/wikipedia/commons/b/b9/Flag_of_Minnesota.svg",
        hint: "This flag has a blue field with the state seal showing a farmer, Native American, and St. Anthony Falls."
    },
    {
        state: "Mississippi",
        flag: "https://upload.wikimedia.org/wikipedia/commons/4/42/Flag_of_Mississippi.svg",
        hint: "This new flag features a magnolia blossom with stars and the phrase 'In God We Trust'."
    },
    {
        state: "Missouri",
        flag: "https://upload.wikimedia.org/wikipedia/commons/5/5a/Flag_of_Missouri.svg",
        hint: "This flag has three horizontal stripes with the state coat of arms in the center, surrounded by 24 stars."
    },
    {
        state: "Montana",
        flag: "https://upload.wikimedia.org/wikipedia/commons/c/cb/Flag_of_Montana.svg",
        hint: "This flag features a blue field with the state seal showing mountains, a plow, and mining tools."
    },
    {
        state: "Nebraska",
        flag: "https://upload.wikimedia.org/wikipedia/commons/4/4d/Flag_of_Nebraska.svg",
        hint: "This flag has a blue field with the state seal in gold and silver."
    },
    {
        state: "Nevada",
        flag: "https://upload.wikimedia.org/wikipedia/commons/f/f1/Flag_of_Nevada.svg",
        hint: "This flag features a blue field with a silver star, sagebrush, and the word 'Nevada'."
    },
    {
        state: "New Hampshire",
        flag: "https://upload.wikimedia.org/wikipedia/commons/2/28/Flag_of_New_Hampshire.svg",
        hint: "This flag has a blue field with the state seal showing the ship Raleigh."
    },
    {
        state: "New Jersey",
        flag: "https://upload.wikimedia.org/wikipedia/commons/9/92/Flag_of_New_Jersey.svg",
        hint: "This flag features a buff-colored field with the state coat of arms showing three plows."
    },
    {
        state: "New Mexico",
        flag: "https://upload.wikimedia.org/wikipedia/commons/c/c3/Flag_of_New_Mexico.svg",
        hint: "This flag has a yellow field with a red Zia sun symbol, representing the Zia Pueblo."
    },
    {
        state: "New York",
        flag: "https://upload.wikimedia.org/wikipedia/commons/1/1a/Flag_of_New_York.svg",
        hint: "This flag features a blue field with the state coat of arms showing Liberty and Justice."
    },
    {
        state: "North Carolina",
        flag: "https://upload.wikimedia.org/wikipedia/commons/b/bb/Flag_of_North_Carolina.svg",
        hint: "This flag has a blue field with a white star and the dates of important historical events."
    },
    {
        state: "North Dakota",
        flag: "https://upload.wikimedia.org/wikipedia/commons/e/ee/Flag_of_North_Dakota.svg",
        hint: "This flag features a blue field with an eagle holding arrows and an olive branch."
    },
    {
        state: "Ohio",
        flag: "https://upload.wikimedia.org/wikipedia/commons/4/4c/Flag_of_Ohio.svg",
        hint: "This is the only non-rectangular state flag, shaped like a pennant with a blue triangle and red and white stripes."
    },
    {
        state: "Oklahoma",
        flag: "https://upload.wikimedia.org/wikipedia/commons/6/6e/Flag_of_Oklahoma.svg",
        hint: "This flag features a blue field with a Native American shield and peace pipe crossed with an olive branch."
    },
    {
        state: "Oregon",
        flag: "https://upload.wikimedia.org/wikipedia/commons/b/b9/Flag_of_Oregon.svg",
        hint: "This is the only state flag with different designs on both sides, featuring the state seal and a beaver."
    },
    {
        state: "Pennsylvania",
        flag: "https://upload.wikimedia.org/wikipedia/commons/f/f7/Flag_of_Pennsylvania.svg",
        hint: "This flag has a blue field with the state coat of arms featuring two horses and a ship."
    },
    {
        state: "Rhode Island",
        flag: "https://upload.wikimedia.org/wikipedia/commons/f/f3/Flag_of_Rhode_Island.svg",
        hint: "This flag features a white field with a golden anchor surrounded by 13 stars and the word 'Hope'."
    },
    {
        state: "South Carolina",
        flag: "https://upload.wikimedia.org/wikipedia/commons/6/69/Flag_of_South_Carolina.svg",
        hint: "This flag has a blue field with a white palmetto tree and crescent moon."
    },
    {
        state: "South Dakota",
        flag: "https://upload.wikimedia.org/wikipedia/commons/1/1a/Flag_of_South_Dakota.svg",
        hint: "This flag features a blue field with the state seal surrounded by a golden blazing sun."
    },
    {
        state: "Tennessee",
        flag: "https://upload.wikimedia.org/wikipedia/commons/9/9e/Flag_of_Tennessee.svg",
        hint: "This flag has a red field with a blue circle containing three white stars and a blue stripe."
    },
    {
        state: "Texas",
        flag: "https://upload.wikimedia.org/wikipedia/commons/f/f7/Flag_of_Texas.svg",
        hint: "This flag features a blue vertical stripe with a white star, and horizontal white and red stripes."
    },
    {
        state: "Utah",
        flag: "https://upload.wikimedia.org/wikipedia/commons/f/f6/Flag_of_Utah.svg",
        hint: "This flag has a blue field with the state seal showing a beehive and the year 1847."
    },
    {
        state: "Vermont",
        flag: "https://upload.wikimedia.org/wikipedia/commons/4/49/Flag_of_Vermont.svg",
        hint: "This flag features a blue field with the state coat of arms showing a pine tree and cow."
    },
    {
        state: "Virginia",
        flag: "https://upload.wikimedia.org/wikipedia/commons/4/47/Flag_of_Virginia.svg",
        hint: "This flag has a blue field with the state seal showing Virtue standing over a fallen tyrant."
    },
    {
        state: "Washington",
        flag: "https://upload.wikimedia.org/wikipedia/commons/5/54/Flag_of_Washington.svg",
        hint: "This flag features a green field with the state seal showing George Washington's profile."
    },
    {
        state: "West Virginia",
        flag: "https://upload.wikimedia.org/wikipedia/commons/2/22/Flag_of_West_Virginia.svg",
        hint: "This flag has a white field with a blue border and the state coat of arms featuring a farmer and miner."
    },
    {
        state: "Wisconsin",
        flag: "https://upload.wikimedia.org/wikipedia/commons/2/22/Flag_of_Wisconsin.svg",
        hint: "This flag features a blue field with the state coat of arms and the word 'Wisconsin'."
    },
    {
        state: "Wyoming",
        flag: "https://upload.wikimedia.org/wikipedia/commons/b/bc/Flag_of_Wyoming.svg",
        hint: "This flag has a blue field with a white bison bearing the state seal."
    }
];
