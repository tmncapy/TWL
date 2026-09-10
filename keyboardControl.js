$(function () {
    "use strict";

    window.TheWeakestLink = window.TheWeakestLink || {};

    (function (twl) {
        // being keyboard listener event
		$(document).on('keydown',function(e){
			if(twl.KeyboardLocked){
				return;
			}
			
			if(e.keyCode == 38) // up arrow
			{
				if(twl.HeadToHeadSequenceIndex > 0){
					twl.MarkCurrentHeadToHeadQuestionCorrect();
				}
				else if(twl.RoundSequenceIndex === -1 || twl.IsExplainingRules){
					twl.ClimbChain();
				}
			}
			else if(e.keyCode == 40) // down arrow
			{
				if(twl.HeadToHeadSequenceIndex > 0){
					twl.MarkCurrentHeadToHeadQuestionWrong();
				}
				else if(twl.RoundSequenceIndex === -1 || twl.IsExplainingRules){
					twl.ResetChain();
				}
			}
			else if(e.keyCode >= 49 && e.keyCode <= 57) // key's '1 to 9' for contestant functions
			{
				if(twl.LoadContestantInformation){
					var correspondingContestantNumberBasedOnKeyIndex = e.keyCode - 48;
					
					if(twl.InNormalGameMode){
						if(twl.VotingSequenceIndex === 4 && !twl.HasRemovedContestant){
							var isContesantAlreadyRemoved = true;
							
							if(twl.Contestants[correspondingContestantNumberBasedOnKeyIndex - 1] !== null && twl.Contestants[correspondingContestantNumberBasedOnKeyIndex - 1] !== undefined){
								twl.Contestants[correspondingContestantNumberBasedOnKeyIndex - 1] = null;
								isContesantAlreadyRemoved = false;
							}
							
							if(!isContesantAlreadyRemoved){
								twl.HasRemovedContestant = true;	
							}
						}
					}
					else if(twl.InHeadToHeadMode)
					{
						if(twl.HeadToHeadSequenceIndex === 1 && !twl.IsHeadToHeadFirstPlayerDetermined)
						{
							if(twl.Contestants[correspondingContestantNumberBasedOnKeyIndex - 1] !== null && twl.Contestants[correspondingContestantNumberBasedOnKeyIndex - 1] !== undefined){
								$("#head-to-head-name-1").html(twl.Contestants[correspondingContestantNumberBasedOnKeyIndex - 1].FirstName);
								
								twl.IsHeadToHeadFirstPlayerDetermined = true;
								
								for(var c = 0; c < twl.Contestants.length; c++){
									if(c !== (correspondingContestantNumberBasedOnKeyIndex - 1) && twl.Contestants[c] !== null && twl.Contestants[c] !== undefined){
										$("#head-to-head-name-2").html(twl.Contestants[c].FirstName);
										return;
									}
								}
							}
						}
					}
				}
			}
			else if(e.keyCode == 65) // key A for new ambience sound
			{
				if(!twl.IsInCommercial && twl.RoundSequenceIndex !== -1 && !twl.InHeadToHeadMode && !twl.InSuddenDeathMode){
					twl.RelieveSound = true;
					twl.PlayAmbienceCue();
				}
			}
			else if(e.keyCode == 66) // key B for banking the chain
			{
				if(!twl.IsInCommercial && !twl.InHeadToHeadMode && !twl.InSuddenDeathMode){
					twl.BankCurrentChain();
					twl.ResetChain();
				}
			}
			else if(e.keyCode == 67) // key C for commericial in / out
			{
				if(twl.RoundSequenceIndex !== -1 && !twl.InHeadToHeadMode && !twl.InSuddenDeathMode && !twl.IsExplainingRules){
					if(twl.CommercialSequenceIndex === 0){
						twl.IsInCommercial = true;
						twl.PlayGeneralCue("vote.over.mp3");
						setTimeout(twl.StopAmbienceCue, 1000);
						
						twl.IsRenderingSuperRingScene = true;
						twl.IsRenderingLogoAnimationScene = true;
						twl.AnimateSuperRingVideoSwitchTweenStep1();
						twl.AnimateLogoVideoSwitchScene();
						
						twl.CommercialSequenceIndex = 1;
					}
					else if(twl.CommercialSequenceIndex === 1){
						twl.PlayGeneralCue("commercial.mp3");
						
						twl.AnimateSuperRingVideoSwitchTweenStep2();
						twl.CommercialSequenceIndex = 2;
						twl.IsInCommercial = false;
					}
					else if(twl.CommercialSequenceIndex === 2){
						twl.PlayGeneralCue("vote.over.mp3");
						twl.PlayAmbienceCue();
						twl.CommercialSequenceIndex = 0;
					}
				}
			}
			else if(e.keyCode == 69) // key E for explain rules
			{
				if(!twl.InHeadToHeadMode && !twl.InSuddenDeathMode && !twl.IsInCommercial){
					if(twl.RoundSequenceIndex === 0){
						if(!twl.IsExplainingRules && twl.InNormalGameMode){
							twl.InNormalGameMode = false;
							twl.IsExplainingRules = true;
							$("#coin-1 div.coin-red").css("opacity", 1);
							twl.ToggleRoundGraphics(true, (1600 / (twl.NumberOfCoins + 1)), 0);
						}
						else if(twl.IsExplainingRules && !twl.InNormalGameMode){
							twl.InNormalGameMode = true;
							twl.ToggleRoundGraphics(false, (1600 / (twl.NumberOfCoins + 1)), twl.NumberOfCoins);
						}
					}
				}
			}
			else if(e.keyCode == 71) // key G for game intro and closing
			{
				if(twl.GameIntroOverSequenceIndex === 0){
					$("div.disclaimer").animate({"opacity": 0}, 500, "linear", function(){
						twl.PlayGeneralCue("game.intro.mp3");
					
						$("#video").animate({opacity: 1}, 1000, "linear");
						
						setTimeout(function(){
							twl.IsRenderingSuperRingScene = true;
							twl.AnimateSuperRingIntroTween();
						}, 15750);
						
						twl.GameIntroOverSequenceIndex = 1;
					});
				}
				else if(twl.GameIntroOverSequenceIndex === 1){
					$("#logo-animation-scene").animate({"opacity": "0"}, 1000, "linear");
					twl.InNormalGameMode = true;
					twl.PlayGeneralCue("vote.over.mp3");
					twl.PlayAmbienceCue();
					twl.GameIntroOverSequenceIndex = 2;
				}
				else if(twl.GameIntroOverSequenceIndex === 2 && twl.HasWinnerBeenDeclared){
					twl.PlayGeneralCue("closing.mp3");
					twl.IsGameOver = true;
					setTimeout(twl.StopAmbienceCue, 500);
					
					setTimeout(function(){
						twl.IsRenderingSuperRingScene = true;
						twl.IsRenderingLogoAnimationScene = true;
						twl.AnimateSuperRingVideoSwitchTweenStep1();
						twl.AnimateLogoVideoSwitchScene();
					}, 25000);
					
					twl.GameIntroOverSequenceIndex = 3;
				}
			}
			else if(e.keyCode == 72) // key H for head to head
			{
				if(!twl.IsInCommercial){
					if((twl.CurrentRound) === twl.NumberOfCoins && twl.RoundSequenceIndex === -2){
						twl.InHeadToHeadMode = true;
						twl.InNormalGameMode = false;
						
						if(twl.HeadToHeadSequenceIndex === 0){
							twl.PlayGeneralCue("head.to.head.intro.mp3");
							setTimeout(twl.StopAmbienceCue, 1250);
							twl.HeadToHeadSequenceIndex = 1;
							
							setTimeout(function(){
								twl.IsRenderingSuperRingScene = true;
								twl.IsRenderingLogoAnimationScene = true;
								twl.AnimateSuperRingVideoSwitchTweenStep1();
								twl.AnimateLogoVideoSwitchScene();
							}, 500);
						}
						else if(twl.HeadToHeadSequenceIndex === 1 && twl.IsHeadToHeadFirstPlayerDetermined){
							twl.PlayGeneralCue("head.to.head.choose.mp3");
							
							setTimeout(function(){
								twl.PlayHeadToHeadCue("head.to.head.mp3");
								twl.ToggleHeadToHeadGraphics();
							}, 3000);
							
							twl.HeadToHeadSequenceIndex = 2;
						}
						else if(twl.HeadToHeadSequenceIndex === 2){
							twl.ToggleHeadToHeadGraphics();
							twl.HeadToHeadSequenceIndex = -1;
						}
					}
				}
			}
			else if(e.keyCode == 73 )// key I for video switch (used for contestant intro mostly)
			{
				if(!twl.IsInCommercial){
					if(twl.ContestantIntroductionSequence === 0){
						twl.PlayGeneralCue("round.or.vote.intro.mp3");
						setTimeout(twl.PlayAmbienceCue, 750);
						
						if(twl.ShowVideoSwitchAnimation){
							twl.IsRenderingSuperRingScene = true;
							twl.IsRenderingLogoAnimationScene = true;
							twl.AnimateSuperRingVideoSwitchTweenStep1();
							twl.AnimateLogoVideoSwitchScene();
						}
					}
				}
			}
			else if(e.keyCode == 80) // key P for pausing / restarting clock
			{
				if(twl.RoundSequenceIndex = -1){
					if(twl.IsClockPaused){
						twl.StartClock();
						
						setTimeout(function(){
							if(twl.ClockTimeRemaining <= 120){
								twl.PlayGeneralCue("round.start.v2.mp3");
								setTimeout(twl.PlayRoundBackgroundCue, 600);
							}
							else{
								twl.PlayGeneralCue("round.start.mp3");
								setTimeout(twl.PlayRoundBackgroundCue, 600);
							}
						}, 500);
						
						setTimeout(twl.StopAmbienceCue, 700);
					}
					else {
						twl.PauseClock();
						twl.PlayGeneralCue("pause.clock.mp3");
						setTimeout(function(){
							twl.StopRoundBackgroundCue();
							twl.PlayAmbienceCue();
						}, 500);
					}
					
					twl.IsClockPaused = !twl.IsClockPaused;
				}
			}
			else if(e.keyCode == 82) // key R round intro and start
			{
				if(!twl.IsExplainingRules && !twl.IsInCommercial){
					if(twl.InNormalGameMode){
						if(twl.RoundSequenceIndex === 0){
							twl.ToggleRoundGraphics(true, (1600 / (twl.NumberOfCoins + 1)), 0);
							twl.PlayGeneralCue("round.or.vote.intro.mp3");
							setTimeout(twl.StopAmbienceCue, 750);
							twl.RoundSequenceIndex = 1;
						}
						else if(twl.RoundSequenceIndex === 1){
							twl.StartClock();
							
							setTimeout(function(){
								if(twl.ClockTimeRemaining <= 120){
									twl.PlayGeneralCue("round.start.v2.mp3");
									setTimeout(twl.PlayRoundBackgroundCue, 600);
								}
								else{
									twl.PlayGeneralCue("round.start.mp3");
									setTimeout(twl.PlayRoundBackgroundCue, 600);
								}
							}, 500);
							
							$("#coin-1 div.coin-red").animate({"opacity": "1"}, 500, "linear");
							
							twl.RoundSequenceIndex = -1;
						}
						else if(twl.RoundSequenceIndex === 2){
							twl.ToggleRoundGraphics(false, (1600 / (twl.NumberOfCoins + 1)), twl.NumberOfCoins);
							twl.RoundSequenceIndex = -2;
						}
					}
				}
			}
			else if(e.keyCode == 83) // key S for sudden death
			{
				if(twl.HeadToHeadSequenceIndex === -1){
					if(twl.SuddenDeathSequenceIndex === 0){
						twl.PlayGeneralCue("sudden.death.intro.mp3");
						setTimeout(twl.StopHeadToHeadCue, 2500);
						setTimeout(function(){
							twl.PlaySuddenDeathCue("sudden.death.bed.mp3");
						}, 2500);
						
						setTimeout(function(){
							twl.IsRenderingSuperRingScene = true;
							twl.IsRenderingLogoAnimationScene = true;
							twl.AnimateSuperRingVideoSwitchTweenStep1();
							twl.AnimateLogoVideoSwitchScene();
						}, 500);
						
						twl.InSuddenDeathMode = true;
						
						twl.SuddenDeathSequenceIndex = -1;
					}
				}
			}
			else if(e.keyCode == 84) // key T for total banked strap
			{
				if(!twl.IsExplainingRules && !twl.IsInCommercial){
					twl.ToggleTotalBank();
				}
			}
			else if(e.keyCode == 86) // key V vote intro / outro
			{
				if(!twl.IsInCommercial){
					if(twl.RoundSequenceIndex === -2 && (twl.CurrentRound) < twl.NumberOfPlayers){
						if(twl.VotingSequenceIndex <= 1){
							twl.PlayGeneralCue("round.or.vote.intro.mp3");
							setTimeout(twl.PlayAmbienceCue, 750);
							twl.VotingSequenceIndex++;
							
							if(twl.CommercialSequenceIndex === 2){
								twl.IsInCommercial = false;
								twl.CommercialSequenceIndex = 0;
							}
						}
						else if(twl.VotingSequenceIndex <= 3){
							twl.PlayGeneralCue("vote.over.mp3");
							twl.VotingSequenceIndex++;
						}
					}
				}
			}
			else if(e.keyCode == 87) // key W for walk of shame
			{
				if(!twl.IsInCommercial){
					if(twl.VotingSequenceIndex === 4){
						if(twl.WalkOfShameSequenceIndex === 0 && ((twl.LoadContestantInformation && twl.HasRemovedContestant) || !twl.LoadContestantInformation)){
							twl.PlayWalkOfShameCue();
							setTimeout(twl.StopAmbienceCue, 1750);
							
							if(twl.ShowVideoSwitchAnimation){
								setTimeout(function(){
									twl.IsRenderingSuperRingScene = true;
									twl.IsRenderingLogoAnimationScene = true;
									twl.AnimateSuperRingVideoSwitchTweenStep1();
									twl.AnimateLogoVideoSwitchScene();
								}, 4000);
							}
							
							twl.WalkOfShameTimeout = setTimeout(function(){
								twl.WalkOfShameSequenceIndex = 0;
								twl.RoundSequenceIndex = 0;
								twl.VotingSequenceIndex = 0;
								twl.PlayAmbienceCue();
							}, 27000);
							
							twl.HasRemovedContestant = false;
							
							twl.WalkOfShameSequenceIndex++;
						}
						else {
							if(twl.WalkOfShameSequenceIndex === 1){
								twl.PlayGeneralCue("back.to.contestants.v2.mp3");
								setTimeout(twl.StopWalkOfShameCue, 1000);
								setTimeout(twl.PlayAmbienceCue, 1000);
								clearTimeout(twl.WalkOfShameTimeout);
								twl.RoundSequenceIndex = 0;
								twl.VotingSequenceIndex = 0;
								twl.WalkOfShameSequenceIndex = 0;
							}
						}
					}
					else if (twl.HeadToHeadSequenceIndex > 1 || twl.HeadToHeadSequenceIndex === -1){
						twl.PlayGeneralCue("winner.mp3");
						
						twl.HasWinnerBeenDeclared = true;
						twl.InHeadToHeadMode = false;
						twl.InSuddenDeathMode = false;
						
						setTimeout(function(){
							twl.StopHeadToHeadCue();
							twl.StopSuddenDeathCue();
							twl.PlayAmbienceCue();
						}, 350);
					}
				}
			}
			
			twl.KeyboardLocked = true;
			setTimeout(function(){ twl.KeyboardLocked = false; }, twl.KeyboardTimeoutThresholdInSeconds * 1000);
		});
    }(window.TheWeakestLink = window.TheWeakestLink || {}));
});
