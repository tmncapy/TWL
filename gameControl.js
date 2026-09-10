$(function () {
    "use strict";

    window.TheWeakestLink = window.TheWeakestLink || {};

    (function (twl) {
		// begin coin tree, time coin, and head to head coin setups
		for(var coinIndex = (twl.NumberOfCoins - 1); coinIndex > 0; coinIndex--){
			var currentRow = twl.CoinTable.insertRow(-1);
			var currentCell = currentRow.insertCell(0);
			
			currentCell.innerHTML = "<div class='coin-holder'>"
								  + "<div class='coin-small' style='z-index:" + coinIndex + "' id='coin-"+ coinIndex + "'>"
								  + "<div class='coin-blue'></div>"
								  + "<div class='coin-red'></div>"
								  + "<p>" + window.accounting.formatMoney(twl.CoinAmounts[coinIndex - 1], twl.CurrencySymbol, 0) + "</p>"
								  + "</div>"
								  + "</div>"
		}
		
		
		
		$("div#coin-top p").text(window.accounting.formatMoney(twl.CoinAmounts[twl.CoinAmounts.length - 1], twl.CurrencySymbol, 0));
		$("div.coin-bottom p").html(window.accounting.formatMoney(0, twl.CurrencySymbol, 0));
		$("div.coin-bank-total").html(window.accounting.formatMoney(0, twl.CurrencySymbol, 0));
		
		if(twl.IsTimeCoinPositionAtBottom){
			$("div.coin-time").css("bottom", "25px");
		}
		else{
			$("div.coin-time").css("top", "25px");
		}
		
		if(twl.IsOnScreenGraphicsReversed){
			$("div.coin-table-holder").css({"right":"100px", "left":"auto"});
			$("div.coin-small").css("right", "-650px"); // default is 0
			$("div#coin-top").css({"right":"-350px", "left":"auto","z-index": twl.NumberOfCoins}); // default is 100
			$("div.coin-bottom").css({"bottom":"-300px", "right":"100px", "left":"auto"}); // default is 25
			$("div.coin-time").css({"left":"-200px", "right":"auto"}); // default is 100
		}
		else{
			$("div.coin-small").css("left", "-650px"); // default is 0
			$("div#coin-top").css({"left":"-350px", "z-index": twl.NumberOfCoins}); // default is 100
			$("div.coin-bottom").css("bottom", "-300px"); // default is 25
			$("div.coin-time").css("right","-200px"); // default is 100
		}
		
		var headToHeadRow1 = twl.HeadToHeadTable.rows[0], headToHeadRow2 = twl.HeadToHeadTable.rows[1];
		
		var topCoinNumber = 1;
		var bottomCoinNumber = 2;
		
		for(var headToHeadIndex = 1; headToHeadIndex <= twl.NumberOfHeadToHeadQuestionsPerContestant; headToHeadIndex++){
			var row1Cell = headToHeadRow1.insertCell(-1);
			var row2Cell = headToHeadRow2.insertCell(-1);
			
			row1Cell.innerHTML = "<div class='coin-head-to-head' id='head-to-head-coin-" + topCoinNumber + "'>"
			+ "<div class='coin-head-to-head-blue'></div>"
			+ "<div class='coin-head-to-head-red'></div>"
			+ "<p>" + headToHeadIndex + "</p>"
			+ "<img src='Images/check.png' alt='checkmark' class='checkmark' /><img src='Images/xmark.png' alt='checkmark' class='xmark' />"
			+ "</div>";
			
			row2Cell.innerHTML = "<div class='coin-head-to-head' id='head-to-head-coin-" + bottomCoinNumber + "'>"
			+ "<div class='coin-head-to-head-blue'></div>"
			+ "<div class='coin-head-to-head-red'></div>"
			+ "<p>" + headToHeadIndex + "</p>"
			+ "<img src='Images/check.png' alt='checkmark' class='checkmark' /><img src='Images/xmark.png' alt='checkmark' class='xmark' />"
			+ "</div>";
			
			topCoinNumber += 2;
			bottomCoinNumber += 2;
		}
		
		$(".head-to-head-table tbody tr:first-child td:nth-child(2) p").css("color", "white");
		
		twl.IsNullEmptyOrUndefined = function (item) {
			return (item === null || item === undefined || item === "" || item === "Null" || item === "null");
		};
		
		twl.BankCurrentChain = function(){
			if(twl.CurrentChainLinkNumber > 1){
				twl.CurrentRoundBankedTotal += twl.CoinAmounts[twl.CurrentChainLinkNumber - 2];
				
				if(twl.CurrentRoundBankedTotal >= twl.CoinAmounts[twl.CoinAmounts.length - 1]){
					twl.CurrentRoundBankedTotal = twl.CoinAmounts[twl.CoinAmounts.length - 1];
					
					if(twl.ClockTimeRemaining > 0){
						twl.PlayGeneralCue("perfect.round.mp3");
						setTimeout(twl.StopRoundBackgroundCue, 250);
						setTimeout(twl.PlayAmbienceCue, 750);
						twl.PauseClock();
						twl.RoundSequenceIndex = 2;
					}
				}
				
				$("div.coin-bottom p").html(window.accounting.formatMoney(twl.CurrentRoundBankedTotal, twl.CurrencySymbol, 0));
			}
		};
		
		twl.ClimbChain = function(){
			if(twl.CurrentChainLinkNumber === 1){
				$("#coin-1 div.coin-red").css("opacity", 0);
				$("#coin-" + (twl.CurrentChainLinkNumber + 1) + " div.coin-red").css("opacity", 1);
				twl.CurrentChainLinkNumber++;
			}
			else {	
				var calculatedTop = 0;
			
				if(twl.CurrentChainLinkNumber === twl.NumberOfCoins){
					var previousCoinTopOffset = $("#coin-" + (TheWeakestLink.CurrentChainLinkNumber - 1)).offset().top;
					var secondPreviousCoinTopOffset = $("#coin-" + (TheWeakestLink.CurrentChainLinkNumber - 2)).offset().top;
					
					calculatedTop = previousCoinTopOffset - 40 - (secondPreviousCoinTopOffset - previousCoinTopOffset);
					
					twl.CurrentCoinAnimation = $("#coin-top").animate({"top": calculatedTop + "px"}, 500, "linear", function(){
						$("#coin-top" + " div.coin-red").css("opacity", 0);
					});
					
					twl.CurrentChainLinkNumber++;
				}
				else if(twl.CurrentChainLinkNumber < twl.NumberOfCoins) {
					var heightOfPreviousCoinParent = parseInt($("#coin-" + (twl.CurrentChainLinkNumber - 1)).parent().parent().css("height").replace("px",""));

					var currentCoinExtraTop = (heightOfPreviousCoinParent - 90) / 2;

					calculatedTop = (heightOfPreviousCoinParent * (twl.CurrentChainLinkNumber - 1)) + ((currentCoinExtraTop * 2) * (twl.CurrentChainLinkNumber - 1));

					twl.CurrentCoinAnimation = $("#coin-" + twl.CurrentChainLinkNumber).animate({"top": calculatedTop + "px"}, 500, "linear", function(){						
						if(twl.CurrentChainLinkNumber === twl.NumberOfCoins){
							$("div#coin-top div.coin-red").css("opacity", 1);
						}
						else{
							$("#coin-" + (twl.CurrentChainLinkNumber) + " div.coin-red").css("opacity", 1);
						}
						
						$("#coin-" + (twl.CurrentChainLinkNumber - 1) + " div.coin-red").css("opacity", 0);
					});
					
					twl.CurrentChainLinkNumber++;
				}
			}
		};
		
		twl.MarkCurrentHeadToHeadQuestionCorrect = function(){
			$("#head-to-head-coin-" + twl.CurrentHeadToHeadQuestionNumber + " p").css("opacity", "0");
			$("#head-to-head-coin-" + twl.CurrentHeadToHeadQuestionNumber + " div.coin-head-to-head-red").css("opacity", "1");
			$("#head-to-head-coin-" + twl.CurrentHeadToHeadQuestionNumber + " img.checkmark").css("opacity", "1");
			$("#head-to-head-coin-" + (twl.CurrentHeadToHeadQuestionNumber + 1) + " p").css("color", "white");
			twl.CurrentHeadToHeadQuestionNumber++;
		};
		
		twl.MarkCurrentHeadToHeadQuestionWrong = function(){
			$("#head-to-head-coin-" + twl.CurrentHeadToHeadQuestionNumber + " p").css("opacity", "0");
			$("#head-to-head-coin-" + twl.CurrentHeadToHeadQuestionNumber + " img.xmark").css("opacity", "1");
			$("#head-to-head-coin-" + (twl.CurrentHeadToHeadQuestionNumber + 1) + " p").css("color", "white");
			twl.CurrentHeadToHeadQuestionNumber++;
		};
		
		twl.ResetChain = function(unHighlightBottomMostCoin){
			try{
				$(twl.CurrentCoinAnimation).stop();
			}
			catch(e){
				// animation may already be done
			}
			
			$("div.coin-small").css("top", "0px");
			twl.CurrentChainLinkNumber = 1;
			$("div.coin-small div.coin-red").css("opacity", 0);
			
			if(!unHighlightBottomMostCoin){
				$("#coin-1 div.coin-red").css("opacity", 1);
			}
			
			$("div#coin-top div.coin-red").css("opacity", 0);
			$("div#coin-top").css("top", "25px");
		};
		
		twl.SetClockRoundTime = function(){
			var timeLeft = twl.FirstRoundTimeInSeconds - ((twl.CurrentRound - 1) * twl.TimeLostEachRoundInSeconds);
			var minutes = 0, seconds = 0;
			
			while(timeLeft >= 60)
			{
				minutes++;
				timeLeft -= 60;
			}
			
			while(timeLeft > 0)
			{
				seconds++;
				timeLeft -= 1;
			}
			
			seconds = seconds < 10 ? "0" + seconds : seconds;
			
			$(".time-left").text(minutes + ":" + seconds);
			twl.ClockTimeRemaining = twl.FirstRoundTimeInSeconds - ((twl.CurrentRound - 1) * twl.TimeLostEachRoundInSeconds);
		};
		
		twl.StartClock = function(timeLeft, delay){
			twl.ClockTimeout = setTimeout(function(){
				twl.CountDownClock(new Date().getTime(), 0);
			}, 1000);	
		};
		
		twl.PauseClock = function(timeLeft, delay){
			clearTimeout(twl.ClockTimeout);
		};
		
		twl.CountDownClock = function(startTime, currentTime){
			twl.ClockTimeRemaining--;
			
			var timeDifference = (new Date().getTime() - startTime) - currentTime;
			var minutes = 0, seconds = 0;
			var timeCopy = twl.ClockTimeRemaining;
			
			currentTime += 1000;
			
			while(timeCopy >= 60)
			{
				minutes++;
				timeCopy -= 60;
			}
			
			while(timeCopy > 0)
			{
				seconds++;
				timeCopy -= 1;
			}
			
			seconds = seconds < 10 ? "0" + seconds : seconds;
			
			$(".time-left").text(minutes + ":" + seconds);
			
			if(twl.ClockTimeRemaining > 0){
				twl.ClockTimeout = setTimeout(function(){
					twl.CountDownClock(startTime, currentTime);
				}, (1000 - timeDifference));
			}
			else{
				twl.RoundSequenceIndex = 2;
				setTimeout(twl.PlayAmbienceCue, 500);
			}
		};
		
		twl.ToggleHeadToHeadGraphics = function(){
			if($("div.head-to-head-tree").css("opacity") <= 0){
				$("div.head-to-head-tree").animate({"opacity": 1}, 500, "linear");
			}
			else{
				$("div.head-to-head-tree").animate({"opacity": 0}, 500, "linear");
			}
		};
		
		twl.ToggleRoundGraphics = function(isShowingGraphics, delay, index){
			if(isShowingGraphics){
				if(index === 0){
					if(!twl.IsExplainingRules){
						if(twl.IsOnScreenGraphicsReversed){
							$("div.coin-time").animate({"left":"100px"}, 250, "linear");
						}
						else{
							$("div.coin-time").animate({"right":"100px"}, 250, "linear");
						}
					}
					
					$("div.coin-bottom").animate({"bottom":"25px"}, 250, "linear");
				}
				else if(index === twl.NumberOfCoins){
					if(twl.IsOnScreenGraphicsReversed){
						$("div#coin-top").animate({"right": "100px"}, 250, "linear");
					}
					else{
						$("div#coin-top").animate({"left": "100px"}, 250, "linear");
					}
				}
				else{
					if(twl.IsOnScreenGraphicsReversed){
						$("#coin-" + index).animate({"right": "0px"}, 250, "linear");
					}
					else{
						$("#coin-" + index).animate({"left": "0px"}, 250, "linear");
					}
				}
			}
			else{
				if(index === 0){
					if(!twl.IsExplainingRules){
						if(twl.IsOnScreenGraphicsReversed){
							$("div.coin-time").animate({"left":"-200px"}, 250, "linear");
						}
						else{
							$("div.coin-time").animate({"right":"-200px"}, 250, "linear");
						}
					}
					
					$("div.coin-bottom").animate({"bottom":"-300px"}, 250, "linear", function(){
						twl.ResetChain(true);
						
						if(!twl.IsExplainingRules){
							if((twl.CurrentRound + 1) === twl.NumberOfCoins){
								twl.CurrentGameBankedTotal += (twl.CurrentRoundBankedTotal * twl.FinalRoundMultiplier);
							}
							else{
								twl.CurrentGameBankedTotal += twl.CurrentRoundBankedTotal;
							}
							
							twl.CurrentRoundBankedTotal = 0;
							twl.CurrentRound++;
							twl.SetClockRoundTime();
						}
						else{
							twl.CurrentRoundBankedTotal = 0;
							twl.IsExplainingRules = false;
						}
						
						$("div.coin-bank-total").html(window.accounting.formatMoney(twl.CurrentGameBankedTotal, twl.CurrencySymbol, 0));
						$("div.coin-bottom p").html(window.accounting.formatMoney(0, twl.CurrencySymbol, 0));
					});
				}
				else if(index === twl.NumberOfCoins){
					if(twl.IsOnScreenGraphicsReversed){
						$("div#coin-top").animate({"right": "-350px"}, 250, "linear");
					}
					else{
						$("div#coin-top").animate({"left": "-350px"}, 250, "linear");
					}
				}
				else{
					if(twl.IsOnScreenGraphicsReversed){
						$("#coin-" + index).animate({"right": "-650px"}, 250, "linear");
					}
					else{
						$("#coin-" + index).animate({"left": "-650px"}, 250, "linear");
					}
				}
			}
			
			if(isShowingGraphics){
				index++;
			}
			else{
				index--;
			}
			
			if(index >= 0 && index <= twl.NumberOfCoins){
				setTimeout(function(){
					twl.ToggleRoundGraphics(isShowingGraphics, delay, index);
				}, delay);
			}
		};
		
		twl.ToggleTotalBank = function(){
			if($("div.coin-bank-total").css("opacity") <= 0){
				$("div.coin-bank-total").animate({"opacity": 1}, 500, "linear");
				$("div.coin-bank-total-footer").animate({"opacity": 1}, 500, "linear");
			}
			else{
				$("div.coin-bank-total").animate({"opacity": 0}, 500, "linear");
				$("div.coin-bank-total-footer").animate({"opacity": 0}, 500, "linear");
			}
		};
		
		twl.SetClockRoundTime();
    }(window.TheWeakestLink = window.TheWeakestLink || {}));
});



