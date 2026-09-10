$(function () {
    "use strict";

    window.TheWeakestLink = window.TheWeakestLink || {};

    (function (twl) {	
		twl.SetupSuperRingScene = function(){
			
			var container = document.getElementById("super-ring-animation-scene");
			twl.SuperRingSceneRenderer.setSize(window.innerWidth, window.innerHeight);
			container.appendChild(twl.SuperRingSceneRenderer.domElement);
			
			//new window.THREE.OrbitControls(twl.SuperRingSceneStageCamera, twl.SuperRingSceneRenderer.domElement);
			
			twl.SuperRingSceneStageCamera.position.z = 4.5;
			
			/***** Lights *****/
			var leftWhiteSuperRingLight = new THREE.DirectionalLight(0xffffff);
			leftWhiteSuperRingLight.position.set(-5,0,5);
			twl.SuperRingScene.add(leftWhiteSuperRingLight);
			
			var leftBlueSuperRingLight = new THREE.DirectionalLight(0x3A6B8D);
			leftBlueSuperRingLight.position.set(-5,5,15);
			twl.SuperRingScene.add(leftBlueSuperRingLight);
			
			var rightWhiteSuperRingLight = new THREE.DirectionalLight(0xffffff);
			rightWhiteSuperRingLight.position.set(3,0,0);
			twl.SuperRingScene.add(rightWhiteSuperRingLight);
			
			var topBlueSuperRingLight = new THREE.DirectionalLight(0x3A6B8D);
			topBlueSuperRingLight.position.set(0,5,0);
			twl.SuperRingScene.add(topBlueSuperRingLight);
			
			var bottomBlueSuperRingLight = new THREE.DirectionalLight(0x3A6B8D);
			bottomBlueSuperRingLight.position.set(-5,-5,5);
			twl.SuperRingScene.add(bottomBlueSuperRingLight);
			/* ************************** */

			var arcSuperShape = new window.THREE.Shape();
			arcSuperShape.absarc(0, 0, 4, 0, Math.PI * 2, 0, false);
						
			var holeSuperPath = new window.THREE.Path();
			holeSuperPath.absarc(0, 0, 3.975, 0, Math.PI * 2, true);
			arcSuperShape.holes.push(holeSuperPath);
			
			var superRingGeometry = new window.THREE.ExtrudeGeometry(arcSuperShape, twl.RingExtrusionSettings);
			twl.SuperRingMesh = new window.THREE.Mesh(superRingGeometry, twl.RingsAndTextMaterial);
			
			twl.SuperRingMesh.rotation.y = ((Math.PI / 180) * -75);
			twl.SuperRingGroup.rotation.z = ((Math.PI / 180) * -60);
			
			superRingGeometry.center();
			twl.SuperRingGroup.add(twl.SuperRingMesh);
			
			twl.SuperRingScene.add(twl.SuperRingGroup);
		};
		
		twl.AnimateSuperRingIntroTween = function(){
			twl.SuperRingGroup.rotation.z = ((Math.PI / 180) * -60);
			
			var superRingRotationStart = { y: -75 };
			var superRingRotationEnd = { y: -105 };
			
			var superRingIntroTween = new window.TWEEN.Tween(superRingRotationStart).to(superRingRotationEnd, 1750);
			
			superRingIntroTween.onUpdate(function(){
				twl.SuperRingMesh.rotation.y = (Math.PI / 180) * superRingRotationStart.y;
			});
			
			superRingIntroTween.onComplete(function(){
				twl.IsRenderingSuperRingScene = false;
			});
			
			superRingIntroTween.start();
			setTimeout(function(){
				$(".stage-background").css("animation", "super_ring_intro 1.2115373s");
			}, 220);
			
			twl.IsRenderingIntroScene1 = true;
			twl.AnimateIntroRingsScene1();
		};
		
		twl.AnimateSuperRingVideoSwitchTweenStep1 = function(){
			twl.SuperRingGroup.rotation.z = ((Math.PI / 180) * -60);
			
			var superRingRotationStart1 = { y: -72.5 };
			var superRingRotationEnd1 = { y: -107.5 };
			
			var superRingIntroTween1 = new window.TWEEN.Tween(superRingRotationStart1).to(superRingRotationEnd1, 1250);
			
			superRingIntroTween1.onUpdate(function(){
				twl.SuperRingMesh.rotation.y = (Math.PI / 180) * superRingRotationStart1.y;
			});
			
			superRingIntroTween1.onComplete(function(){
				if(!twl.IsGameOver && !twl.IsInCommercial){
					twl.AnimateSuperRingVideoSwitchTweenStep2();
				}
			});
			
			superRingIntroTween1.start();
			
			setTimeout(function(){
				$("#logo-animation-scene").css("animation", "super_ring_video_switch_step_1 0.85s");
				$(".stage-background").css("animation", "super_ring_video_switch_step_1 0.85s");
				$("#logo-animation-scene").css("opacity", 1);
				$(".stage-background").css("opacity", 1);
			}, 220);
		};
		
		twl.AnimateSuperRingVideoSwitchTweenStep2 = function(){
			twl.SuperRingGroup.rotation.z = ((Math.PI / 180) * 60);
			
			var superRingRotationStart2 = { y: -75 };
			var superRingRotationEnd2 = { y: -105 };
			
			var superRingIntroTween2 = new window.TWEEN.Tween(superRingRotationStart2).to(superRingRotationEnd2, 1250);
			
			superRingIntroTween2.onUpdate(function(){
				twl.SuperRingMesh.rotation.y = (Math.PI / 180) * superRingRotationStart2.y;
			});
			
			superRingIntroTween2.onComplete(function(){
				twl.IsRenderingSuperRingScene = false;
			});
			
			setTimeout(function(){
				superRingIntroTween2.start();
				
				setTimeout(function(){
					$("#logo-animation-scene").css("animation", "super_ring_video_switch_step_2 0.85s");
					$(".stage-background").css("animation", "super_ring_video_switch_step_2 0.85s");
				}, 170);
			},500);
		};
		
		twl.RenderSuperRingScene = function(){
			twl.SuperRingSceneRenderer.render(twl.SuperRingScene, twl.SuperRingSceneStageCamera);
		};
		
		twl.RenderSuperRingSceneUpdate = function(){
			
		};
    }(window.TheWeakestLink = window.TheWeakestLink || {}));
});
