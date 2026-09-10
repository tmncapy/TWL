$(function () {
    "use strict";

    window.TheWeakestLink = window.TheWeakestLink || {};

    (function (twl) {
		twl.SetupIntro4Scene = function(){
			var container = document.getElementById("intro-animation-scene-4");
			twl.IntroScene4Renderer.setSize(window.innerWidth, window.innerHeight);
			container.appendChild(twl.IntroScene4Renderer.domElement);
			
			//new window.THREE.OrbitControls(twl.IntroAnimationScene4StageCamera, twl.IntroScene4Renderer.domElement);
			
			twl.IntroAnimationScene4StageCamera.position.z = 1.5;
			
			/***** Lights *****/
			var leftWhiteSuperRingLight = new THREE.DirectionalLight(0xffffff);
			leftWhiteSuperRingLight.position.set(-5,0,5);
			twl.IntroScene4.add(leftWhiteSuperRingLight);
			
			var leftBlueSuperRingLight = new THREE.DirectionalLight(0x3A6B8D);
			leftBlueSuperRingLight.position.set(-5,5,15);
			twl.IntroScene4.add(leftBlueSuperRingLight);
			
			var rightWhiteSuperRingLight = new THREE.DirectionalLight(0xffffff);
			rightWhiteSuperRingLight.position.set(5,0,0);
			twl.IntroScene4.add(rightWhiteSuperRingLight);
			
			var topBlueSuperRingLight = new THREE.DirectionalLight(0x3A6B8D);
			topBlueSuperRingLight.position.set(0,5,0);
			twl.IntroScene4.add(topBlueSuperRingLight);
			
			var bottomBlueSuperRingLight = new THREE.DirectionalLight(0x3A6B8D);
			bottomBlueSuperRingLight.position.set(-5,-5,5);
			twl.IntroScene4.add(bottomBlueSuperRingLight);
			/* ************************** */
			
			/***** Groups *****/
			var leftRingGroup = new window.THREE.Group();
			var middleRingGroup = new window.THREE.Group();
			var rightRingGroup = new window.THREE.Group();
			/* ************************** */
			
			/***** Left Ring Setup *****/
			var leftRingShape = new window.THREE.Shape();
			leftRingShape.absarc(0, 0, 0.9, 0, Math.PI * 2, 0, false);
			
			var leftRingHolePath = new window.THREE.Path();
			leftRingHolePath.absarc(0, 0, 0.875, 0, Math.PI * 2, true);
			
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
			
			var weakestFontGeometry = new window.THREE.TextGeometry(twl.RingMiddleWord, {
				font: twl.ImpactFont,
				size: 0.15,
				height: 0.1,
				curveSegments: 12
			});
			
			var weakestTextMesh = new window.THREE.Mesh(weakestFontGeometry, twl.RingsAndTextMaterial);
			weakestFontGeometry.center();
			weakestTextMesh.position.y = 1.15;
			
			var weakestModifier = new window.THREE.BendModifier();
			
			var dir = new THREE.Vector3( 0, -1, 0 );
		    var ax =  new THREE.Vector3( 0, 0, 1 );
		
			var weakestAngle = Math.PI / 7;
			weakestModifier.set( dir, ax, weakestAngle ).modify(weakestTextMesh.geometry);
			
			middleRingGroup.add(weakestTextMesh);
			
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
			leftRingGroup.position.x = -0.75;
			leftRingGroup.position.z = -0.25;
			leftRingGroup.position.y = -0.35;
			leftRingGroup.rotation.x = (Math.PI / 180) * -55;
			
			middleRingGroup.add(middleRing);
			middleRing.geometry.center();
			middleRingGroup.rotation.z = (Math.PI / 180) * 7;
			middleRingGroup.rotation.y = (Math.PI / 180) * 50;
			middleRingGroup.rotation.x = (Math.PI / 180) * 25;
			middleRingGroup.position.x = 0.5;
			middleRingGroup.position.y = -0.25;
			middleRingGroup.position.z = 0.25;
			
			rightRingGroup.add(rightRing);
			rightRing.geometry.center();
			rightRingGroup.rotation.x = (Math.PI / 180) * 60;
			rightRing.rotation.y = (Math.PI / 180) * -20;
			rightRingGroup.position.x = 0.65;
			rightRingGroup.position.y = -0.75;
			
			twl.IntroScene4.add(leftRingGroup);
			twl.IntroScene4.add(middleRingGroup);
			twl.IntroScene4.add(rightRingGroup);
			
			var middleRingRotationStart = { z:7 };
			var middleRingRotationEnd = { z:55 };
			
			twl.IntroScene4MiddleRingRotationTween = new window.TWEEN.Tween(middleRingRotationStart).to(middleRingRotationEnd, 2000);
			
			twl.IntroScene4MiddleRingRotationTween.onUpdate(function(){
				middleRingGroup.rotation.z = (Math.PI / 180) * middleRingRotationStart.z;
			});
			
			var rightRingRotationStart = { x:60 };
			var rightRingRotationEnd = { x:50 };
			
			twl.IntroScene4RightRingRotationTween = new window.TWEEN.Tween(rightRingRotationStart).to(rightRingRotationEnd, 2000);
			
			twl.IntroScene4RightRingRotationTween.onUpdate(function(){
				rightRingGroup.rotation.x = (Math.PI / 180) * rightRingRotationStart.x;
			});
			
			twl.IntroScene4RightRingRotationTween.onComplete(function(){
				twl.IsRenderingLogoAnimationScene = true;
				twl.AnimateLogoRingsIntroScene();
			});
		};
		
		twl.AnimateIntroRingsScene4 = function(){
			twl.IsRenderingIntroScene3 = false;
			twl.IntroScene4MiddleRingRotationTween.start();
			twl.IntroScene4RightRingRotationTween.start();
			$("#intro-animation-scene-4").css("opacity", 1);
			$(".stage-background-light").css({"left":"0px", "right":"0px", "top":"-1080px", "bottom":"auto"});
			$("#intro-animation-scene-3").css("opacity", 0);
		};
		
		twl.RenderIntroScene4 = function(){
			twl.IntroScene4Renderer.render(twl.IntroScene4, twl.IntroAnimationScene4StageCamera);
		};
		
		twl.RenderIntroScene4Update = function(){
			
		};
    }(window.TheWeakestLink = window.TheWeakestLink || {}));
});
