$(function () {
    "use strict";

    window.TheWeakestLink = window.TheWeakestLink || {};

    (function (twl) {
		/* 
		   Following general game flow, the starting amount of contestants should be the same as the number of coins
		
		   Additionally the number of coins should never exceeed 9 else graphics may become difficult to fit on the screen 
		   and no known version has ever exceeded this amount. Also no version has ever gone below 6 contestants / coins
		*/
		twl.NumberOfCoins = 8;
		twl.NumberOfPlayers = 8;
		twl.CurrencySymbol = "$";
		twl.CurrentRound = 1; // should always be one to start with
		twl.FinalRoundMultiplier = 2;
		twl.FirstRoundTimeInSeconds = 180;
		twl.TimeLostEachRoundInSeconds = 10;
		twl.NumberOfHeadToHeadQuestionsPerContestant = 5; // most ever seen is 5 on any version of the show, can do more just be aware of graphics space on the screen
		twl.KeyboardTimeoutThresholdInSeconds = 0.5; // tool to prevent too many actions from being triggered at the same time due to holding key down for too long. make smaller to allow for quicker unlocking of keyboard keys
		
		twl.CoinAmounts = [1000,2500,5000,10000,25000,50000,75000,125000]; // start from the bottom and go upward, a value per coin
		
		twl.IsOnScreenGraphicsReversed = false; // most formats place the coin-tree on the left side while some do on the right side
		twl.IsTimeCoinPositionAtBottom = true; // should the time countdown coin be at the top of bottom of the screen
		twl.LoadContestantInformation = true;
		twl.ShowTopWordOnRing = true; // determines weather or not to show the word "the" on the top ring in the logo animations
		twl.ShowVideoSwitchAnimation = true; // useful mostly for the contestant introduction sequence and walk of shame sequences, true by default, set to false if no video feeds will be used
		
		twl.RingLeftWord = " "; // if you decide to implement another language's word here you may need to adjust the angle parameters inside of the both the "animationIntroScene4.js" and "animationLogoScene.js" files
		twl.RingMiddleWord = "T H Ằ N G  N G U"; // if you decide to implement another language's word here you may need to adjust the angle parameters inside of the both the "animationIntroScene4.js" and "animationLogoScene.js" files
		twl.RingRightWord = "L Ê N  G I À N"; // if you decide to implement another language's word here you may need to adjust the angle parameters inside of the both the "animationIntroScene4.js" and "animationLogoScene.js" files
		
		/* ************************************************************************* */
		/* DO NOT MODIFY ANYTHING BELOW THIS LINE UNLESS YOU KNOW WHAT YOU ARE DOING */
		/* ************************************************************************* */
		
		// arrays
		twl.Contestants = [];
		
		// booleans
		twl.HasRemovedContestant = false;
		twl.HasWinnerBeenDeclared = false;
		twl.InNormalGameMode = false;
		twl.InHeadToHeadMode = false;
		twl.InSuddenDeathMode = false;
		twl.IsClockPaused = false;
		twl.IsGameOver = false;
		twl.IsHeadToHeadFirstPlayerDetermined = false;
		twl.IsInCommercial = false;
		twl.IsExplainingRules = false;
		twl.RelieveSound = false;		
		
		twl.IsRenderingIntroScene1 = false;
		twl.IsRenderingIntroScene2 = false;
		twl.IsRenderingIntroScene3 = false;
		twl.IsRenderingIntroScene4 = false;
		twl.IsRenderingLogoAnimationScene = false;
		twl.IsRenderingSuperRingScene = true;
		
		// elements
		twl.CoinTable = document.getElementsByClassName("coin-table")[0];
		twl.HeadToHeadTable = document.getElementsByClassName("head-to-head-table")[0];
		
		// ints
		twl.ClockTimeRemaining = parseInt(twl.FirstRoundTimeInSeconds);
		twl.CommercialSequenceIndex = 0;
		twl.ContestantIntroductionSequence = 0;
		twl.CurrentChainLinkNumber = 1;
		twl.CurrentGameBankedTotal = 0;
		twl.CurrentHeadToHeadQuestionNumber = 1;
		twl.CurrentRoundBankedTotal = 0;
		twl.GameIntroOverSequenceIndex = 0;
		twl.HeadToHeadSequenceIndex = 0;
		twl.RoundSequenceIndex = 0;
		twl.SuddenDeathSequenceIndex = 0;
		twl.TotalNumberOfRoundsRemaining = twl.NumberOfPlayers - 1; // should always be one less than the number of contestants
		twl.VotingSequenceIndex = 0;
		twl.WalkOfShameSequenceIndex = 0;
		
		// audios
		twl.RoundBackgroundCue = null;
		twl.GeneralCue = null;
		twl.AmbienceCue = null;
		twl.WalkOfShameCue = null;
		twl.HeadToHeadCue = null;
		twl.SuddenDeathCue = null;
		
		// timeouts
		twl.ClockTimeout = null;
		twl.KeybordTimeout = null;
		twl.WalkOfShameTimeout = null;
				
		/* *************************** */
		// ThreeJS objects
		/* *************************** */
		
		// camera
		twl.IntroAnimationScene1StageCamera = new window.THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 50);
		twl.IntroAnimationScene2StageCamera = new window.THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 50);
		twl.IntroAnimationScene3StageCamera = new window.THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 50);
		twl.IntroAnimationScene4StageCamera = new window.THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 50);
		twl.LogoRingsSceneStageCamera = new window.THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 50);
		twl.SuperRingSceneStageCamera = new window.THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1.75);
		
		//fonts
		twl.ImpactFont = null;
		
		// scenes
		twl.IntroScene1 = new window.THREE.Scene();
		twl.IntroScene2 = new window.THREE.Scene();
		twl.IntroScene3 = new window.THREE.Scene();
		twl.IntroScene4 = new window.THREE.Scene();
		twl.LogoRingsScene = new window.THREE.Scene();
		twl.SuperRingScene = new window.THREE.Scene();
		
		// renderers
		twl.IntroScene1Renderer = new window.THREE.WebGLRenderer({antialias: true, alpha:true});
		twl.IntroScene2Renderer = new window.THREE.WebGLRenderer({antialias: true, alpha:true});
		twl.IntroScene3Renderer = new window.THREE.WebGLRenderer({antialias: true, alpha:true});
		twl.IntroScene4Renderer = new window.THREE.WebGLRenderer({antialias: true, alpha:true});
		twl.LogoRingsSceneRenderer = new window.THREE.WebGLRenderer({antialias: true, alpha:true});
		twl.SuperRingSceneRenderer = new window.THREE.WebGLRenderer({antialias: true, alpha:true});
		
		// extrusions
		twl.RingExtrusionSettings = { depth : 0.15, steps : 1, bevelEnabled: false, curveSegments: 500 };
		twl.LogoRingExtrusionSettings = { depth : 0.05, steps : 1, bevelEnabled: false, curveSegments: 500 };
		
		// groups
		twl.LogoLeftRingGroup = new window.THREE.Group();
		twl.LogoMiddleRingGroup = new window.THREE.Group();
		twl.LogoRightRingGroup = new window.THREE.Group();
		twl.LogoThreeRingsGroup = new window.THREE.Group();
		twl.SuperRingGroup = new window.THREE.Group();
				
		// materials
		//twl.RingsAndTextMaterial = new window.THREE.MeshStandardMaterial({color: 0x3399ff, roughness: 0.5, metalness: 1, side: window.THREE.DoubleSide });
		twl.RingsAndTextMaterial = new window.THREE.MeshStandardMaterial({color: 0xC0C0C0, roughness: 0.5, metalness: 1, side: window.THREE.DoubleSide });
		
		// meshes
		twl.TheTextMesh = null;
		twl.WeakestTextMesh = null;
		twl.LinkTextMesh = null;
		twl.SuperRingMesh = null;
		
		twl.TheLogoRing = null;
		twl.WeakestLogoRing = null;
		twl.LinkLogoRing = null;
		twl.SuperRing = null;
		
		// tweens
		twl.IntroScene1ThreeRingGroupTween = null;
		twl.IntroScene1MiddleRingTween = null;
		twl.IntroScene1RightRingTween = null;
		
		twl.IntroScene2LeftRingRotationTween = null;
		twl.IntroScene2MiddleRingRotationTween = null;
		twl.IntroScene2RightRingRotationTween = null;
		
		twl.IntroScene3LeftRingRotationTween = null;
		twl.IntroScene3RightRingPositionTween = null;
		
		twl.IntroScene4MiddleRingRotationTween = null;
		twl.IntroScene4RightRingRotationTween = null;
		
		twl.LogoIntroLeftRingRotationTween = null;
		twl.LogoIntroMiddleRingRotationTween = null;
		twl.LogoIntroRightRingRotationTween = null;
		twl.LogoIntroThreeRingsGroupPositionTween = null;
		twl.LogoIntroThreeRingsGroupRotationTween = null;
		
		twl.LogoSwitchVideoLeftRingRotationTween = null;
		twl.LogoSwitchVideoMiddleRingRotationTween = null;
		twl.LogoSwitchVideoRightRingRotationTween = null;
		twl.LogoSwitchVideoThreeRingsGroupPositionTween = null;
		twl.LogoSwitchVideoThreeRingsGroupRotationTween = null;
		
    }(window.TheWeakestLink = window.TheWeakestLink || {}));
});