var app = angular.module('recipeApp', ["ngRoute"]);

app.config(function($routeProvider) {
    $routeProvider
        .when("/", {
            templateUrl: "index.html",
            controller: "RecipeController"
        })
        .when("/home", {
            templateUrl: "home.html",
            controller: "RecipeController"
        })
        .when("/contact", {
            templateUrl: "contact.html" // Handles your static text page
        })
        .when("/recipe", {
            templateUrl: "add-recipe.html", // Dedicated form route file
            controller: "RecipeController"  // Shared to access $scope.addRecipe()
        })
        .otherwise({
             redirectTo: "/"
        });
});

app.controller('RecipeController', function($scope, $location) {
    // Array stores recipe items locally in application memory state
    $scope.recipes = [
        {
            title: 'Classic Margherita Pizza',
            ingredients: 'Dough, Mozzarella, Tomatoes, Basil',
            instructions: 'Roll out the dough, top with ingredients, bake at 220°C for 15 mins.',
            time: 30,
            image: 'https://unsplash.com'
        }
    ];

    $scope.newRecipe = {};

    $scope.addRecipe = function() {
        $scope.recipes.push(angular.copy($scope.newRecipe));
        $scope.newRecipe = {}; // Flush old input values out of the form variables
        $location.path("/home"); // Automatically redirect the user back to view the grid
    };
});
