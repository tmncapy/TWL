$(function () {
    "use strict";

    window.TheWeakestLink = window.TheWeakestLink || {};

    (function (twl) {
		twl.SetupIntro1Scene = function(){
			var container = document.getElementById("intro-animation-scene-1");
			twl.IntroScene1Renderer.setSize(window.innerWidth, window.innerHeight);
			container.appendChild(twl.IntroScene1Renderer.domElement);
			
			twl.IntroAnimationScene1StageCamera.position.z = 1.5;
			
			//new window.THREE.OrbitControls(twl.IntroAnimationScene1StageCamera, twl.IntroScene1Renderer.domElement);
						
			/***** Lights *****/
			var leftWhiteSuperRingLight = new THREE.DirectionalLight(0xffffff);
			leftWhiteSuperRingLight.position.set(-5,0,5);
			twl.IntroScene1.add(leftWhiteSuperRingLight);
			
			var leftBlueSuperRingLight = new THREE.DirectionalLight(0x3A6B8D);
			leftBlueSuperRingLight.position.set(-5,5,15);
			twl.IntroScene1.add(leftBlueSuperRingLight);
			
			var rightWhiteSuperRingLight = new THREE.DirectionalLight(0xffffff);
			rightWhiteSuperRingLight.position.set(5,0,0);
			twl.IntroScene1.add(rightWhiteSuperRingLight);
			
			var topBlueSuperRingLight = new THREE.DirectionalLight(0x3A6B8D);
			topBlueSuperRingLight.position.set(0,5,0);
			twl.IntroScene1.add(topBlueSuperRingLight);
			
			var bottomBlueSuperRingLight = new THREE.DirectionalLight(0x3A6B8D);
			bottomBlueSuperRingLight.position.set(-5,-5,5);
			twl.IntroScene1.add(bottomBlueSuperRingLight);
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
			
			//leftRingGroup.add(leftRing);
			//leftRing.geometry.center();
			
			middleRingGroup.add(middleRing);
			middleRing.geometry.center();
			
			rightRingGroup.add(rightRing);
			rightRing.geometry.center();
			
			//leftRingGroup.position.x = -0.25;
			middleRingGroup.position.x = -0.125;
			
			//leftRingGroup.rotation.x = (Math.PI / 180) * -90;
			middleRingGroup.rotation.x = (Math.PI / 180) * 10;
			rightRingGroup.rotation.x = (Math.PI / 180) * -10;
			
			threeRingGroup.rotation.y = (Math.PI / 180) * 110;
			threeRingGroup.rotation.z = (Math.PI / 180) * -35;
			threeRingGroup.position.x = 3;
			threeRingGroup.position.y = -2.5;
			
			threeRingGroup.add(leftRingGroup);
			threeRingGroup.add(middleRingGroup);
			threeRingGroup.add(rightRingGroup);
			
			twl.IntroScene1.add(threeRingGroup);
			
			var threeRingGroupStartPosition = { x:3, y:-2.5 };
			var threeRingGroupEndPosition = { x:-0.15, y:-1.15 };
			
			twl.IntroScene1ThreeRingGroupTween = new window.TWEEN.Tween(threeRingGroupStartPosition).to(threeRingGroupEndPosition, 2000);
			twl.IntroScene1ThreeRingGroupTween.delay(500);
			
			twl.IntroScene1ThreeRingGroupTween.onComplete(function(){
				twl.IsRenderingIntroScene2 = true;
				twl.AnimateIntroRingsScene2();
			});
			
			twl.IntroScene1ThreeRingGroupTween.onUpdate(function(){
				threeRingGroup.position.x = threeRingGroupStartPosition.x;
				threeRingGroup.position.y = threeRingGroupStartPosition.y;
			});

			var middleRingStartRotation = { x: 0};
			var middleRingEndRotation = { x: 35};
			
			twl.IntroScene1MiddleRingTween = new window.TWEEN.Tween(middleRingStartRotation).to(middleRingEndRotation, 2000);
			twl.IntroScene1MiddleRingTween.delay(500);
			
			twl.IntroScene1MiddleRingTween.onUpdate(function(){
				middleRing.rotation.x = (Math.PI / 180) * middleRingStartRotation.x;
			});
			
			var rightRingStartRotation = { x: 0};
			var rightRingEndRotation = { x: -35};
			
			twl.IntroScene1RightRingTween = new window.TWEEN.Tween(rightRingStartRotation).to(rightRingEndRotation, 2000);
			twl.IntroScene1RightRingTween.delay(500);
			
			twl.IntroScene1RightRingTween.onUpdate(function(){
				rightRing.rotation.x = (Math.PI / 180) * rightRingStartRotation.x;
			});
		};
		
		twl.AnimateIntroRingsScene1 = function(){
			twl.IntroScene1ThreeRingGroupTween.start();
			twl.IntroScene1MiddleRingTween.start();
			twl.IntroScene1RightRingTween.start();
		};
		
		twl.RenderIntroScene1 = function(){
			twl.IntroScene1Renderer.render(twl.IntroScene1, twl.IntroAnimationScene1StageCamera);
		};
		
		twl.RenderIntroScene1Update = function(){
			
		};
    }(window.TheWeakestLink = window.TheWeakestLink || {}));
});
