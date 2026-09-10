$(function () {
    "use strict";

    window.TheWeakestLink = window.TheWeakestLink || {};

    (function (twl) {
		if(twl.LoadContestantInformation){
			$.ajax({
				type: "GET",
				url: "XML/contestants.xml",
				dataType: "xml",
				async: true,
				success: function (xml) {
					try {
						var contestants = $(xml).find("contestant");
						
						if(contestants.length < twl.NumberOfPlayers){
							alert("There was not enough contestant information supplied in the 'contestants.xml' file to properly setup the controller. Please check to make sure you have the same number of 'contestant' nodes in the XML file that correspond with the number of players defined in the 'variables.js' file.");
						}
						else{
							for(var i = 0; i < twl.NumberOfPlayers; i++){
								twl.Contestants.push({
									FirstName: $(contestants[i]).find("firstName")[0].textContent,
									LastName: $(contestants[i]).find("lastName")[0].textContent
								})
							}
						}
					}
					catch (e) {
						console.log(e);
					}
				},
				error: function (e) {
					console.log(e.message || e.Message);
				}
			});
		}
		else{
			for(var i = 0; i < 9; i++){
				twl.Contestants.push({
					FirstName: "Player " (i + 1), 
					LastName: ""
				})
			}
		}
	}(window.TheWeakestLink = window.TheWeakestLink || {}));
});