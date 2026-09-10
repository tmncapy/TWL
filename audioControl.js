$(function () {
    "use strict";

    window.TheWeakestLink = window.TheWeakestLink || {};
	
    (function (twl) {
		twl.PlayGeneralCue = function(filename){
			try{
				if(twl.IsNullEmptyOrUndefined(filename)){
					return;
				}
				
				twl.GeneralCue =  new Audio("Audio/" + filename);
				twl.GeneralCue.play();
			}
			catch(e){
				// do nothing
			}
		};
		
		twl.PlayAmbienceCue = function(){
			try{
				twl.StopAmbienceCue();
				
				twl.AmbienceCue =  new Audio("Audio/background.mp3");
				twl.AmbienceCue.play();
				twl.RelieveSound = false;
			}
			catch(e){
				// do nothing
			}
		};
		
		twl.StopAmbienceCue = function(){
			try{
				if(twl.RelieveSound){
					return;
				}
				
				twl.AmbienceCue.pause();
			}
			catch(e){
				// do nothing
			}
		};
		
		twl.PlayHeadToHeadCue = function(filename){
			try {
				twl.HeadToHeadCue =  new Audio("Audio/" + filename);
				twl.HeadToHeadCue.play();
			}
			catch(e){
				// swallow
			}
		};
		
		twl.StopHeadToHeadCue = function(){
			try {
				twl.HeadToHeadCue.pause();
			}
			catch(e){
				// swallow
			}
		};
		
		twl.PlayRoundBackgroundCue = function(){
			try{
				var cueFileName = "";
				var startTime = 0;
							
				if (twl.ClockTimeRemaining > 120){
					cueFileName = twl.UseUpbeatRoundEndingSounds ? "3.00.upbeat.ending.mp3" : "3.00.regular.ending.mp3";
					startTime = 180 - twl.ClockTimeRemaining;
				}
				else{
					cueFileName = twl.UseUpbeatRoundEndingSounds ? "2.00.upbeat.ending.mp3" : "2.00.regular.ending.mp3";
					startTime = 120 - twl.ClockTimeRemaining;
				}
				
				if(startTime !== 0){
					startTime += 0.25;
				}
				
				twl.RoundBackgroundCue =  new Audio("Audio/" + cueFileName);
				twl.RoundBackgroundCue.currentTime = startTime;
				twl.RoundBackgroundCue.play();
			}
			catch(e){
				// do nothing
			}
		};
		
		twl.StopRoundBackgroundCue = function(){
			try{
				twl.RoundBackgroundCue.pause();
			}
			catch(e){
				// swallow
			}
		};
		
		twl.PlaySuddenDeathCue = function(filename){
			try {
				twl.SuddenDeathCue =  new Audio("Audio/" + filename);
				twl.SuddenDeathCue.play();
			}
			catch(e){
				// swallow
			}
		};
		
		twl.StopSuddenDeathCue = function(){
			try {
				twl.SuddenDeathCue.pause();
			}
			catch(e){
				// swallow
			}
		};
		
		twl.PlayWalkOfShameCue = function(){
			try {
				twl.WalkOfShameCue =  new Audio("Audio/walk.of.shame.mp3");
				twl.WalkOfShameCue.play();
			}
			catch(e){
				// swallow
			}
		};
		
		twl.StopWalkOfShameCue = function(){
			try {
				twl.WalkOfShameCue.pause();
			}
			catch(e){
				// swallow
			}
		};
    }(window.TheWeakestLink = window.TheWeakestLink || {}));
});
