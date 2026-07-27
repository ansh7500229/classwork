var app = angular.module('recipeApp', ['ngRoute']);

// Configure App Routes
app.config(['$routeProvider', function($routeProvider) {
    $routeProvider
        .when('/', {
            templateUrl: 'home.html',
            controller: 'RecipeController'
        })
        .when('/recipe', {
            templateUrl: 'add-recipe.html',
            controller: 'RecipeController'
        })
        .when('/contact', {
            templateUrl: 'contact.html'
        })
        .otherwise({
            redirectTo: '/'
        });
}]);

// Shared service to keep recipes persistent when switching views
app.factory('RecipeService', function() {
    var recipes = [
        {
            title: 'Classic Margherita Pizza',
            ingredients: 'Dough, Mozzarella, Tomatoes, Basil',
            instructions: 'Roll out the dough, top with sliced tomatoes and fresh mozzarella, bake at 220°C for 15 minutes, and garnish with fresh basil leaves.',
            time: 30,
            image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=600&q=80'
        },
        {
            title: 'Avocado Toast',
            ingredients: 'Bread, Avocado, Lemon, Chili flakes',
            instructions: 'Toast the bread slice until golden brown. Mash the avocado with lemon juice, salt, and pepper, spread over the toast, and sprinkle chili flakes.',
            time: 10,
            image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80'
        }
    ];

    return {
        getRecipes: function() {
            return recipes;
        },
        addRecipe: function(recipe) {
            recipes.unshift(recipe);
        }
    };
});

// Application Controller
app.controller('RecipeController', ['$scope', '$location', 'RecipeService', function($scope, $location, RecipeService) {
    $scope.recipes = RecipeService.getRecipes();
    $scope.newRecipe = {};

    $scope.addRecipe = function() {
        if ($scope.newRecipe.title) {
            RecipeService.addRecipe(angular.copy($scope.newRecipe));
            $scope.newRecipe = {}; 
            $location.path('/'); // Redirect back to home grid view
        }
    };
}]);