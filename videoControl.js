$(function () {
    "use strict";

    window.TheWeakestLink = window.TheWeakestLink || {};

    (function (twl) {
		if (!!(navigator.getUserMedia || navigator.webkitGetUserMedia || navigator.mozGetUserMedia || navigator.msGetUserMedia)) {
			try{
				$("#video").css({"width":"100%", "height": "100%"});
            
				var errorCallback = function(e) {
					//console.log('Reeeejected!', e);
				};
            
				navigator.getUserMedia  = navigator.getUserMedia || navigator.webkitGetUserMedia || navigator.mozGetUserMedia || navigator.msGetUserMedia;
            
				var hdConstraints = { video: { mandatory: { minWidth: "100%", minHeight: "100%" }}};
            
				const video = document.querySelector('video');
            
				window.navigator.mediaDevices.getUserMedia(hdConstraints).then((stream) => {video.srcObject = stream});
				
				$("#video").css("opacity", 0);
			}
			catch(e){
			 //swallow 
			}
		}
		else {
		  console.log("getUserMedia() is not supported in your browser");
		}
		
		window.addEventListener("resize", function(){
			var width = window.innerWidth;
			var height = window.innerHeight;
			
			twl.IntroScene1Renderer.setSize(width, height);	
			twl.IntroAnimationScene1StageCamera.updateProjectionMatrix();
			
			twl.IntroScene2Renderer.setSize(width, height);	
			twl.IntroAnimationScene2StageCamera.updateProjectionMatrix();
			
			twl.IntroScene3Renderer.setSize(width, height);	
			twl.IntroAnimationScene3StageCamera.updateProjectionMatrix();
			
			twl.IntroScene4Renderer.setSize(width, height);	
			twl.IntroAnimationScene4StageCamera.updateProjectionMatrix();
			
			twl.LogoRingsSceneRenderer.setSize(width, height);	
			twl.LogoRingsSceneStageCamera.updateProjectionMatrix();
			
			twl.SuperRingSceneRenderer.setSize(width, height);	
			twl.SuperRingSceneStageCamera.updateProjectionMatrix();
		});
		
		twl.RenderLoop = function(time){
			window.requestAnimationFrame(twl.RenderLoop);
			window.TWEEN.update();
			
			if(twl.IsRenderingSuperRingScene){
				twl.RenderSuperRingSceneUpdate();
				twl.RenderSuperRingScene( );
			}
			
			if(twl.IsRenderingIntroScene1){
				twl.RenderIntroScene1Update();
				twl.RenderIntroScene1( );
			}
			
			if(twl.IsRenderingIntroScene2){
				twl.RenderIntroScene2Update();
				twl.RenderIntroScene2( );
			}
			
			if(twl.IsRenderingIntroScene3){
				twl.RenderIntroScene2Update();
				twl.RenderIntroScene3( );
			}
			
			if(twl.IsRenderingIntroScene4){
				twl.RenderIntroScene4Update();
				twl.RenderIntroScene4( );
			}
			
			if(twl.IsRenderingLogoAnimationScene){
				twl.RenderLogoAnimationUpdate();
				twl.RenderLogoAnimationScene();
			}
		};
		
		new window.THREE.FontLoader().load("Fonts/Impact.json", function(font){
			twl.ImpactFont = font;
			
			twl.SetupSuperRingScene();
			twl.SetupIntro1Scene();
			twl.SetupIntro2Scene();
			twl.SetupIntro3Scene();
			twl.SetupIntro4Scene();
			twl.SetupLogoAnimationScene();
			
			twl.RenderLoop();
			
			twl.RenderSuperRingScene();
			twl.RenderIntroScene1();
			twl.RenderIntroScene2();
			twl.RenderIntroScene3();
			twl.RenderIntroScene4();
			twl.RenderLogoAnimationScene();
		});
    }(window.TheWeakestLink = window.TheWeakestLink || {}));
});
