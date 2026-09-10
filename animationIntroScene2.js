$(function () {
    "use strict";

    window.TheWeakestLink = window.TheWeakestLink || {};

    (function (twl) {
		twl.SetupIntro2Scene = function(){
			var container = document.getElementById("intro-animation-scene-2");
			twl.IntroScene2Renderer.setSize(window.innerWidth, window.innerHeight);
			container.appendChild(twl.IntroScene2Renderer.domElement);
			
			twl.IntroAnimationScene2StageCamera.position.z = 1.2;
			
			//new window.THREE.OrbitControls(twl.IntroAnimationScene2StageCamera, twl.IntroScene2Renderer.domElement);
			
			/***** Lights *****/
			var leftWhiteSuperRingLight = new THREE.DirectionalLight(0xffffff);
			leftWhiteSuperRingLight.position.set(-5,0,5);
			twl.IntroScene2.add(leftWhiteSuperRingLight);
			
			var leftBlueSuperRingLight = new THREE.DirectionalLight(0x3A6B8D);
			leftBlueSuperRingLight.position.set(-5,5,15);
			twl.IntroScene2.add(leftBlueSuperRingLight);
			
			var rightWhiteSuperRingLight = new THREE.DirectionalLight(0xffffff);
			rightWhiteSuperRingLight.position.set(5,0,0);
			twl.IntroScene2.add(rightWhiteSuperRingLight);
			
			var topBlueSuperRingLight = new THREE.DirectionalLight(0x3A6B8D);
			topBlueSuperRingLight.position.set(0,5,0);
			twl.IntroScene2.add(topBlueSuperRingLight);
			
			var bottomBlueSuperRingLight = new THREE.DirectionalLight(0x3A6B8D);
			bottomBlueSuperRingLight.position.set(-5,-5,5);
			twl.IntroScene2.add(bottomBlueSuperRingLight);
			/* ************************** */
			
			/***** Groups *****/
			var leftRingGroup = new window.THREE.Group();
			var middleRingGroup = new window.THREE.Group();
			var rightRingGroup = new window.THREE.Group();
			var threeRingGroup = new window.THREE.Group();
			/* ************************** */
			
			/***** Left Ring Setup *****/
			var leftRingShape = new window.THREE.Shape();
			leftRingShape.absarc(0, 0, 1, 0, Math.PI * 2, 0, false);
			
			var leftRingHolePath = new window.THREE.Path();
			leftRingHolePath.absarc(0, 0, 0.975, 0, Math.PI * 2, true);
			
			leftRingShape.holes.push(leftRingHolePath);
			
			var leftRingGeometry = new window.THREE.ExtrudeGeometry(leftRingShape, twl.RingExtrusionSettings);
			var leftRing = new window.THREE.Mesh(leftRingGeometry, twl.RingsAndTextMaterial);
			/* ************************** */
			
			/***** Middle Ring Setup *****/
			var middleRingShape = new window.THREE.Shape();
			middleRingShape.absarc(0, 0, 1, 0, Math.PI * 2, 0, false);
			
			var middleRingHolePath = new window.THREE.Path();
			middleRingHolePath.absarc(0, 0, 0.975, 0, Math.PI * 2, true);
			
			middleRingShape.holes.push(middleRingHolePath);
			
			var middleRingGeometry = new window.THREE.ExtrudeGeometry(middleRingShape, twl.RingExtrusionSettings);
			var middleRing = new window.THREE.Mesh(middleRingGeometry, twl.RingsAndTextMaterial);
			/* ************************** */
			
			/***** Right Ring Setup *****/
			var rightRingShape = new window.THREE.Shape();
			rightRingShape.absarc(0, 0, 1, 0, Math.PI * 2, 0, false);
			
			var rightRingHolePath = new window.THREE.Path();
			rightRingHolePath.absarc(0, 0, 0.975, 0, Math.PI * 2, true);
			
			rightRingShape.holes.push(rightRingHolePath);
			
			var rightRingGeometry = new window.THREE.ExtrudeGeometry(rightRingShape, twl.RingExtrusionSettings);
			var rightRing = new window.THREE.Mesh(rightRingGeometry, twl.RingsAndTextMaterial);
			/* ************************** */
			
			leftRingGroup.add(leftRing);
			leftRing.geometry.center();
			leftRingGroup.position.x = -0.125;
			leftRingGroup.position.z = -0.25;
			leftRingGroup.rotation.y = (Math.PI / 180) * 45;
			leftRingGroup.rotation.x = (Math.PI / 180) * 45;
			
			middleRingGroup.add(middleRing);
			middleRing.geometry.center();
			middleRingGroup.position.x = 0;
			middleRingGroup.position.z = -0.125;
			middleRingGroup.rotation.y = (Math.PI / 180) * -45;
			middleRingGroup.rotation.x = (Math.PI / 180) * 45;
			
			rightRingGroup.add(rightRing);
			rightRing.geometry.center();
			rightRing.rotation.x = (Math.PI / 180) * -70;

			threeRingGroup.add(leftRingGroup);
			threeRingGroup.add(middleRingGroup);
			threeRingGroup.add(rightRingGroup);
			
			threeRingGroup.rotation.z = (Math.PI / 180) * -5;
			
			twl.IntroScene2.add(threeRingGroup);
			
			var rightRingRotationStart = { x: -70 };
			var rightRingRotationEnd = { x: -100 };
			
			twl.IntroScene2RightRingRotationTween = new window.TWEEN.Tween(rightRingRotationStart).to(rightRingRotationEnd, 2200);
			
			twl.IntroScene2RightRingRotationTween.onUpdate(function(){
				rightRing.rotation.x = (Math.PI / 180) * rightRingRotationStart.x;
			});
			
			twl.IntroScene2RightRingRotationTween.onComplete(function(){
				twl.IsRenderingIntroScene3 = true;
				twl.AnimateIntroRingsScene3();
			});

			var middleRingRotationStart = { x: 0 };
			var middleRingRotationEnd = { x: 40 };
			
			twl.IntroScene2MiddleRingRotationTween = new window.TWEEN.Tween(middleRingRotationStart).to(middleRingRotationEnd, 2200);
			
			twl.IntroScene2MiddleRingRotationTween.onUpdate(function(){
				middleRing.rotation.x = (Math.PI / 180) * middleRingRotationStart.x;
			});

			var leftRingRotationStart = { x: 0 };
			var leftRingRotationEnd = { x: 40 };
			
			twl.IntroScene2LeftRingRotationTween = new window.TWEEN.Tween(leftRingRotationStart).to(leftRingRotationEnd, 2200);
			
			twl.IntroScene2LeftRingRotationTween.onUpdate(function(){
				leftRing.rotation.x = (Math.PI / 180) * leftRingRotationStart.x;
			});
		};
		
		twl.AnimateIntroRingsScene2 = function(){
			twl.IsRenderingIntroScene1 = false;
			twl.IntroScene2LeftRingRotationTween.start();
			twl.IntroScene2MiddleRingRotationTween.start();
			twl.IntroScene2RightRingRotationTween.start();
			
			$("#intro-animation-scene-2").css("opacity", 1);
			$(".stage-background-light").css({"left":"-600px", "right": "auto"});
			$("#intro-animation-scene-1").css("opacity", 0);
		};
		
		twl.RenderIntroScene2 = function(){
			twl.IntroScene2Renderer.render(twl.IntroScene2, twl.IntroAnimationScene2StageCamera);
		};
		
		twl.RenderIntroScene2Update = function(){
			
		};
    }(window.TheWeakestLink = window.TheWeakestLink || {}));
});
