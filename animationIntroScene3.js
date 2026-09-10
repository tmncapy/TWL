$(function () {
    "use strict";

    window.TheWeakestLink = window.TheWeakestLink || {};

    (function (twl) {
		twl.SetupIntro3Scene = function(){
			var container = document.getElementById("intro-animation-scene-3");
			twl.IntroScene3Renderer.setSize(window.innerWidth, window.innerHeight);
			container.appendChild(twl.IntroScene3Renderer.domElement);
			
			//new window.THREE.OrbitControls(twl.IntroAnimationScene3StageCamera, twl.IntroScene3Renderer.domElement);
			
			twl.IntroAnimationScene3StageCamera.position.z = 2.25;
			
			/***** Lights *****/
			var leftWhiteSuperRingLight = new THREE.DirectionalLight(0xffffff);
			leftWhiteSuperRingLight.position.set(-5,0,5);
			twl.IntroScene3.add(leftWhiteSuperRingLight);
			
			var leftBlueSuperRingLight = new THREE.DirectionalLight(0x3A6B8D);
			leftBlueSuperRingLight.position.set(-5,5,15);
			twl.IntroScene3.add(leftBlueSuperRingLight);
			
			var rightWhiteSuperRingLight = new THREE.DirectionalLight(0xffffff);
			rightWhiteSuperRingLight.position.set(5,0,0);
			twl.IntroScene3.add(rightWhiteSuperRingLight);
			
			var topBlueSuperRingLight = new THREE.DirectionalLight(0x3A6B8D);
			topBlueSuperRingLight.position.set(0,5,0);
			twl.IntroScene3.add(topBlueSuperRingLight);
			
			var bottomBlueSuperRingLight = new THREE.DirectionalLight(0x3A6B8D);
			bottomBlueSuperRingLight.position.set(-5,-5,5);
			twl.IntroScene3.add(bottomBlueSuperRingLight);
			/* ************************** */
			
			/***** Groups *****/
			var leftRingGroup = new window.THREE.Group();
			var middleRingGroup = new window.THREE.Group();
			var rightRingGroup = new window.THREE.Group();
			var threeRingGroup = new window.THREE.Group();
			/* ************************** */
			
			/***** Left Ring Setup *****/
			var leftRingShape = new window.THREE.Shape();
			leftRingShape.absarc(0, 0, 0.8, 0, Math.PI * 2, 0, false);
			
			var leftRingHolePath = new window.THREE.Path();
			leftRingHolePath.absarc(0, 0, 0.775, 0, Math.PI * 2, true);
			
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
			leftRingGroup.rotation.y = (Math.PI / 180) * 90;
			leftRing.rotation.x = (Math.PI / 180) * 20;
			leftRing.rotation.y = (Math.PI / 180) * -40;
			leftRingGroup.position.x = 0.65;
			leftRingGroup.position.y = -0.25;
			leftRingGroup.position.z = 1.05;
			
			middleRingGroup.add(middleRing);
			middleRing.geometry.center();
			middleRingGroup.rotation.x = (Math.PI / 180) * -40;
			middleRingGroup.position.x = 0.25;
			middleRingGroup.position.y = -1;
			middleRingGroup.position.z = 2.0;

			rightRingGroup.add(rightRing);
			rightRing.geometry.center();
			rightRingGroup.rotation.y = (Math.PI / 180) * 65;
			rightRingGroup.position.y = -0.125;
			rightRingGroup.position.x = 0.85;
			rightRingGroup.position.z = 1;
			
			
			twl.IntroScene3.add(leftRingGroup);
			twl.IntroScene3.add(middleRingGroup);
			twl.IntroScene3.add(rightRingGroup);
			
			var leftRingRotationStart = { y:-40 };
			var leftRingRotationEnd = { y:-10 };
			
			twl.IntroScene3LeftRingRotationTween = new window.TWEEN.Tween(leftRingRotationStart).to(leftRingRotationEnd, 2000);
			
			twl.IntroScene3LeftRingRotationTween.onUpdate(function(){
				leftRing.rotation.y = (Math.PI / 180) * leftRingRotationStart.y;
			});
			
			var rightRingGroupPositionStart = { x: 0.85 };
			var rightRingGroupPositionEnd = { x: 0 };
			
			twl.IntroScene3RightRingPositionTween = new window.TWEEN.Tween(rightRingGroupPositionStart).to(rightRingGroupPositionEnd, 2000);
			
			twl.IntroScene3RightRingPositionTween.onUpdate(function(){
				rightRingGroup.position.x = rightRingGroupPositionStart.x;
			});
			
			twl.IntroScene3RightRingPositionTween.onComplete(function(){
				twl.IsRenderingIntroScene4 = true;
				twl.AnimateIntroRingsScene4();
			});
		};
		
		twl.AnimateIntroRingsScene3 = function(){
			twl.IsRenderingIntroScene2 = false;
			twl.IntroScene3LeftRingRotationTween.start();
			twl.IntroScene3RightRingPositionTween.start();
			$("#intro-animation-scene-3").css("opacity", 1);
			$(".stage-background-light").css({"left":"-400px", "bottom": "-400px"});
			$("#intro-animation-scene-2").css("opacity", 0);
		};
		
		twl.RenderIntroScene3 = function(){
			twl.IntroScene3Renderer.render(twl.IntroScene3, twl.IntroAnimationScene3StageCamera);
		};
		
		twl.RenderIntroScene3Update = function(){
			
		};
    }(window.TheWeakestLink = window.TheWeakestLink || {}));
});
