$(function () {
    "use strict";

    window.TheWeakestLink = window.TheWeakestLink || {};

    (function (twl) {
		twl.SetupLogoAnimationScene = function(){
			var container = document.getElementById("logo-animation-scene");
			twl.LogoRingsSceneRenderer.setSize(window.innerWidth, window.innerHeight);
			container.appendChild(twl.LogoRingsSceneRenderer.domElement);
			
			//new window.THREE.OrbitControls(twl.LogoRingsSceneStageCamera, twl.LogoRingsSceneRenderer.domElement);
			
			twl.LogoRingsSceneStageCamera.position.z = 1.5;
			
			/***** Lights *****/
			var leftWhiteSuperRingLight = new THREE.DirectionalLight(0xffffff);
			leftWhiteSuperRingLight.position.set(-5,0,5);
			twl.LogoRingsScene.add(leftWhiteSuperRingLight);
			
			var leftBlueSuperRingLight = new THREE.DirectionalLight(0x3A6B8D);
			leftBlueSuperRingLight.position.set(-5,5,15);
			twl.LogoRingsScene.add(leftBlueSuperRingLight);
			
			var rightWhiteSuperRingLight = new THREE.DirectionalLight(0xffffff);
			rightWhiteSuperRingLight.position.set(5,0,0);
			twl.LogoRingsScene.add(rightWhiteSuperRingLight);
			
			var topBlueSuperRingLight = new THREE.DirectionalLight(0x3A6B8D);
			topBlueSuperRingLight.position.set(0,5,0);
			twl.LogoRingsScene.add(topBlueSuperRingLight);
			
			var bottomBlueSuperRingLight = new THREE.DirectionalLight(0x3A6B8D);
			bottomBlueSuperRingLight.position.set(-5,-5,5);
			twl.LogoRingsScene.add(bottomBlueSuperRingLight);
			/* ************************** */
			
			/***** Left Ring Setup *****/
			var leftRingShape = new window.THREE.Shape();
			leftRingShape.absarc(0, 0, 0.3, 0, Math.PI * 2, 0, false);
			
			var leftRingHolePath = new window.THREE.Path();
			leftRingHolePath.absarc(0, 0, 0.275, 0, Math.PI * 2, true);
			
			leftRingShape.holes.push(leftRingHolePath);
			
			var leftRingGeometry = new window.THREE.ExtrudeGeometry(leftRingShape, twl.LogoRingExtrusionSettings);
			leftRingGeometry.center();
			var leftRing = new window.THREE.Mesh(leftRingGeometry, twl.RingsAndTextMaterial);
			
			if(twl.ShowTopWordOnRing){
				var theFontGeometry = new window.THREE.TextGeometry(twl.RingLeftWord, {
					font: twl.ImpactFont,
					size: 0.15,
					height: 0.05,
					curveSegments: 12
				});
				
				var theTextMesh = new window.THREE.Mesh(theFontGeometry, twl.RingsAndTextMaterial);
				theFontGeometry.center();
				theTextMesh.position.y = 0.40;
				
				var theModifier = new window.THREE.BendModifier();
				
				var dir = new THREE.Vector3( 0, -1, 0 );
				var ax =  new THREE.Vector3( 0, 0, 1 );
			
				var theAngle = Math.PI / 10.5;
				theModifier.set( dir, ax, theAngle ).modify(theTextMesh.geometry);
				
				twl.LogoLeftRingGroup.add(theTextMesh);
			}
			/* ************************** */
			
			/***** Middle Ring Setup *****/
			var middleRingShape = new window.THREE.Shape();
			middleRingShape.absarc(0, 0, 0.4, 0, Math.PI * 2, 0, false);
			
			var middleRingHolePath = new window.THREE.Path();
			middleRingHolePath.absarc(0, 0, 0.375, 0, Math.PI * 2, true);
			
			middleRingShape.holes.push(middleRingHolePath);
			
			var middleRingGeometry = new window.THREE.ExtrudeGeometry(middleRingShape, twl.LogoRingExtrusionSettings);
			var middleRing = new window.THREE.Mesh(middleRingGeometry, twl.RingsAndTextMaterial);
			
			var weakestFontGeometry = new window.THREE.TextGeometry(twl.RingMiddleWord, {
				font: twl.ImpactFont,
				size: 0.2,
				height: 0.05,
				curveSegments: 12
			});
			
			var weakestTextMesh = new window.THREE.Mesh(weakestFontGeometry, twl.RingsAndTextMaterial);
			weakestFontGeometry.center();
			weakestTextMesh.position.y = 0.55;
			
			var weakestModifier = new window.THREE.BendModifier();
			
			var dir = new THREE.Vector3( 0, -1, 0 );
		    var ax =  new THREE.Vector3( 0, 0, 1 );
		
			var weakestAngle = Math.PI / 3.60;
			weakestModifier.set( dir, ax, weakestAngle ).modify(weakestTextMesh.geometry);
			
			twl.LogoMiddleRingGroup.add(weakestTextMesh);
			
			/* ************************** */
			
			/***** Right Ring Setup *****/
			var rightRingShape = new window.THREE.Shape();
			rightRingShape.absarc(0, 0, 0.45, 0, Math.PI * 2, 0, false);
			
			var rightRingHolePath = new window.THREE.Path();
			rightRingHolePath.absarc(0, 0, 0.425, 0, Math.PI * 2, true);
			
			rightRingShape.holes.push(rightRingHolePath);
			
			var rightRingGeometry = new window.THREE.ExtrudeGeometry(rightRingShape, twl.LogoRingExtrusionSettings);
			var rightRing = new window.THREE.Mesh(rightRingGeometry, twl.RingsAndTextMaterial);
			
			var linkFontGeometry = new window.THREE.TextGeometry(twl.RingRightWord, {
				font: twl.ImpactFont,
				size: 0.2,
				height: 0.05,
				curveSegments: 12
			});
			
			var linkTextMesh = new window.THREE.Mesh(linkFontGeometry, twl.RingsAndTextMaterial);
			linkFontGeometry.center();
			linkTextMesh.position.y = 0.6;
			
			var linkModifier = new window.THREE.BendModifier();
			
			var dir = new THREE.Vector3( 0, -1, 0 );
		    var ax =  new THREE.Vector3( 0, 0, 1 );
		
			var linkAngle = Math.PI / 8.5;
			linkModifier.set( dir, ax, linkAngle ).modify(linkTextMesh.geometry);
			
			twl.LogoRightRingGroup.add(linkTextMesh);
			/* ************************** */
			
			leftRing.geometry.center();
			twl.LogoLeftRingGroup.add(leftRing);
			twl.LogoLeftRingGroup.position.x = -0.25;
			twl.LogoLeftRingGroup.position.y = 0.4;
			twl.LogoLeftRingGroup.rotation.x = (Math.PI / 180) * -15;
			twl.LogoLeftRingGroup.rotation.y = (Math.PI / 180) * 35;
			twl.LogoLeftRingGroup.rotation.z = (Math.PI / 180) * 20;

			middleRing.geometry.center();
			twl.LogoMiddleRingGroup.add(middleRing);
			twl.LogoMiddleRingGroup.rotation.z = (Math.PI / 180) * -50;

			rightRing.geometry.center();
			twl.LogoRightRingGroup.add(rightRing);
			
			twl.LogoRightRingGroup.position.x = 0.4;
			twl.LogoRightRingGroup.position.y = -0.45;
			twl.LogoRightRingGroup.rotation.x = (Math.PI / 180) * 40;
			twl.LogoRightRingGroup.rotation.y = (Math.PI / 180) * -20;
			twl.LogoRightRingGroup.rotation.z = (Math.PI / 180) * -50;

			twl.LogoThreeRingsGroup.rotation.y = (Math.PI / 180) * -15;
			twl.LogoThreeRingsGroup.rotation.x = (Math.PI / 180) * -15;
			
			twl.LogoThreeRingsGroup.position.z = 1;
			
			twl.LogoThreeRingsGroup.add(twl.LogoLeftRingGroup);
			twl.LogoThreeRingsGroup.add(twl.LogoMiddleRingGroup);
			twl.LogoThreeRingsGroup.add(twl.LogoRightRingGroup);
			
			twl.LogoRingsScene.add(twl.LogoThreeRingsGroup);
			
			/* *************** Intro Tweens *************** */
			var leftRingRotationStart = { z: 20 };
			var leftRingRotationEnd = { z: 70 };
			
			twl.LogoIntroLeftRingRotationTween = new window.TWEEN.Tween(leftRingRotationStart).to(leftRingRotationEnd, 3000);
			
			twl.LogoIntroLeftRingRotationTween.onUpdate(function(){
				twl.LogoLeftRingGroup.rotation.z = (Math.PI / 180) * leftRingRotationStart.z;
			});
			
			twl.LogoIntroLeftRingRotationTween.easing(window.TWEEN.Easing.Quadratic.Out);
			
			var middleRingRotationPositionStart = { z: -50 };
			var middleRingRotationPositionEnd = { z: 42.5 };
			
			twl.LogoIntroMiddleRingRotationTween = new window.TWEEN.Tween(middleRingRotationPositionStart).to(middleRingRotationPositionEnd, 3000);
			
			twl.LogoIntroMiddleRingRotationTween.onUpdate(function(){
				twl.LogoMiddleRingGroup.rotation.z = (Math.PI / 180) * middleRingRotationPositionStart.z;
			});
			
			twl.LogoIntroMiddleRingRotationTween.easing(window.TWEEN.Easing.Quadratic.Out);
			
			var rightRingRotationPositionStart = { z: -50 };
			var rightRingRotationPositionEnd = { z: 0 };
			
			twl.LogoIntroRightRingRotationTween = new window.TWEEN.Tween(rightRingRotationPositionStart).to(rightRingRotationPositionEnd, 3000);
			
			twl.LogoIntroRightRingRotationTween.onUpdate(function(){
				twl.LogoRightRingGroup.rotation.z = (Math.PI / 180) * rightRingRotationPositionStart.z;
			});
			
			twl.LogoIntroRightRingRotationTween.easing(window.TWEEN.Easing.Quadratic.Out);
			
			var logoGroupIntroPositionStart = { x: 0, y: 0, z: 1 };
			var logoGroupIntroPositionEnd = { x: -0.75, y: 0, z: 0 };
			
			twl.LogoIntroThreeRingsGroupPositionTween = new window.TWEEN.Tween(logoGroupIntroPositionStart).to(logoGroupIntroPositionEnd, 4000);
			
			twl.LogoIntroThreeRingsGroupPositionTween.onUpdate(function(){
				twl.LogoThreeRingsGroup.position.z = logoGroupIntroPositionStart.z;
				twl.LogoThreeRingsGroup.position.y = logoGroupIntroPositionStart.y;
				twl.LogoThreeRingsGroup.position.x = logoGroupIntroPositionStart.x;
			});
			
			twl.LogoIntroThreeRingsGroupPositionTween.easing(window.TWEEN.Easing.Quadratic.Out);
			
			var logoGroupIntroRotationStart = { y: -15  };
			var logoGroupIntroRotationEnd = { y: 0 };
			
			twl.LogoIntroThreeRingsGroupRotationTween = new window.TWEEN.Tween(logoGroupIntroRotationStart).to(logoGroupIntroRotationEnd, 4000);
			
			twl.LogoIntroThreeRingsGroupRotationTween.onUpdate(function(){
				twl.LogoThreeRingsGroup.rotation.y = (Math.PI / 180) * logoGroupIntroRotationStart.y;
			});
			
			twl.LogoIntroThreeRingsGroupRotationTween.onComplete(function(){
				twl.IsRenderingLogoAnimationScene = false;
				$("div.stage-background").animate({opacity:0}, 500, "linear");
			});
			
			twl.LogoIntroThreeRingsGroupRotationTween.easing(window.TWEEN.Easing.Quadratic.Out);
		};
		
		twl.AnimateLogoVideoSwitchScene = function(){
			var leftRingSwitchVideoRotationStart = { z: 45 };
			var leftRingSwitchVideoRotationEnd = { z: 70 };

			var logoSwitchVideoLeftRingRotationTween = new window.TWEEN.Tween(leftRingSwitchVideoRotationStart).to(leftRingSwitchVideoRotationEnd, 1500);

			logoSwitchVideoLeftRingRotationTween.onUpdate(function(){
				twl.LogoLeftRingGroup.rotation.z = (Math.PI / 180) * leftRingSwitchVideoRotationStart.z;
			});

			logoSwitchVideoLeftRingRotationTween.easing(window.TWEEN.Easing.Quadratic.Out);
			logoSwitchVideoLeftRingRotationTween.start();

			var middleRingSwitchVideoRotationPositionStart = { z: -5 };
			var middleRingSwitchVideoRotationPositionEnd = { z: 42.5 };
            
			var logoSwitchVideoMiddleRingRotationTween = new window.TWEEN.Tween(middleRingSwitchVideoRotationPositionStart).to(middleRingSwitchVideoRotationPositionEnd, 1500);
            
			logoSwitchVideoMiddleRingRotationTween.onUpdate(function(){
				twl.LogoMiddleRingGroup.rotation.z = (Math.PI / 180) * middleRingSwitchVideoRotationPositionStart.z;
			});
            
			logoSwitchVideoMiddleRingRotationTween.easing(window.TWEEN.Easing.Quadratic.Out);
			logoSwitchVideoMiddleRingRotationTween.start();
            
			var rightRingSwitchVideoRotationPositionStart = { z: -25 };
			var rightRingSwitchVideoRotationPositionEnd = { z: 0 };
            
			var logoSwitchVideoRightRingRotationTween = new window.TWEEN.Tween(rightRingSwitchVideoRotationPositionStart).to(rightRingSwitchVideoRotationPositionEnd, 1500);
            
			logoSwitchVideoRightRingRotationTween.onUpdate(function(){
				twl.LogoRightRingGroup.rotation.z = (Math.PI / 180) * rightRingSwitchVideoRotationPositionStart.z;
			});
            
			logoSwitchVideoRightRingRotationTween.easing(window.TWEEN.Easing.Quadratic.Out);
			logoSwitchVideoRightRingRotationTween.start();
            
			var logoGroupSwitchVideoPositionStart = { x: -0.25, y: 0, z: 0.25 };
			var logoGroupSwitchVideoPositionEnd = { x: -0.75, y: 0, z: 0 };
            
			var logoSwitchVideoThreeRingsGroupPositionTween = new window.TWEEN.Tween(logoGroupSwitchVideoPositionStart).to(logoGroupSwitchVideoPositionEnd, 2500);
            
			logoSwitchVideoThreeRingsGroupPositionTween.onUpdate(function(){
				twl.LogoThreeRingsGroup.position.z = logoGroupSwitchVideoPositionStart.z;
				twl.LogoThreeRingsGroup.position.y = logoGroupSwitchVideoPositionStart.y;
				twl.LogoThreeRingsGroup.position.x = logoGroupSwitchVideoPositionStart.x;
			});
            
			logoSwitchVideoThreeRingsGroupPositionTween.easing(window.TWEEN.Easing.Quadratic.Out);
			logoSwitchVideoThreeRingsGroupPositionTween.start();
            
			var logoGroupSwitchVideoRotationStart = { y: -7.5  };
			var logoGroupSwitchVideoRotationEnd = { y: 0 };
            
			var logoSwitchVideoThreeRingsGroupRotationTween = new window.TWEEN.Tween(logoGroupSwitchVideoRotationStart).to(logoGroupSwitchVideoRotationEnd, 2500);
            
			logoSwitchVideoThreeRingsGroupRotationTween.onUpdate(function(){
				twl.LogoThreeRingsGroup.rotation.y = (Math.PI / 180) * logoGroupSwitchVideoRotationStart.y;
			});
            
			logoSwitchVideoThreeRingsGroupRotationTween.onComplete(function(){
				twl.IsRenderingLogoAnimationScene = false;
				
				if(!twl.IsGameOver && !twl.IsInCommercial){
					$("div.stage-background").animate({opacity:0}, 500, "linear");
				}
			});
            
			logoSwitchVideoThreeRingsGroupRotationTween.easing(window.TWEEN.Easing.Quadratic.Out);
			logoSwitchVideoThreeRingsGroupRotationTween.start();
		};
		
		twl.AnimateLogoRingsIntroScene = function(){
			twl.IsRenderingIntroScene4 = false;
			$("#logo-animation-scene").css("opacity", 1);
			$(".stage-background-light").css({"left":"auto", "top": "auto", "right": "-600px", "bottom": "-600px"});
			$("#intro-animation-scene-4").css("opacity", 0);
			twl.LogoIntroLeftRingRotationTween.start();
			twl.LogoIntroMiddleRingRotationTween.start();
			twl.LogoIntroRightRingRotationTween.start();
			twl.LogoIntroThreeRingsGroupPositionTween.start();
			twl.LogoIntroThreeRingsGroupRotationTween.start();
		};
		
		twl.RenderLogoAnimationScene = function(){
			twl.LogoRingsSceneRenderer.render(twl.LogoRingsScene, twl.LogoRingsSceneStageCamera);
		};
		
		twl.RenderLogoAnimationUpdate = function(){
			
		};
    }(window.TheWeakestLink = window.TheWeakestLink || {}));
});
