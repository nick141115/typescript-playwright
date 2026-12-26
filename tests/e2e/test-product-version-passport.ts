import { BaseTest } from "../base/base-test";
import { Components } from "../../src/constants/components";
import { UITextElements } from "../../src/constants/ui-text-elements";
import { Packages } from "../../src/constants/packages";
import { RadarAreaValues } from "../../src/constants/radar-area-values";
import { Lists } from "../../src/constants/lists";
import { Products } from "../../src/constants/products";
import { Versions } from "../../src/constants/versions";
import * as allure from "allure-js-commons";

/** Паспорт версии продукта. */
export class TestProductVersionPassport extends BaseTest {
  private readonly FIRST_STRING_VALUES_WITHOUT_FILTERS: string[] = [
    " ",
    Components.ACPI_SUPPORT_BASE,
    RadarAreaValues.RADAR_AREA_IS_UNKNOWN,
    Packages.PACKAGE_ACPI_SUPPORT_BASE,
    UITextElements.NOT_SPECIFIED,
    "",
    UITextElements.NOT_SPECIFIED,
    "",
  ];

  private readonly FIRST_STRING_VALUES: string[] = [
    " ",
    Components.BIND9_DEV,
    RadarAreaValues.RADAR_AREA_IS_UNKNOWN,
    "1:9.16.50-1~deb11u2",
    UITextElements.NO,
    "",
    UITextElements.NOT_INCLUDED,
    "",
  ];

  /** Паспорт версии продукта, вкладка 'Компонентный состав', отображение фильтра. */
  public async testProductVersionPassportComponentCompositionTabDisplayFilter(): Promise<void> {
    await allure.description(`Паспорт версии продукта, вкладка 'Компонентный состав', отображение фильтра.`);
    await allure.suite(`Паспорт версии продукта, вкладка 'Компонентный состав', отображение фильтра.`);
    await allure.allureId("1521374");
    await allure.tms("https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1521374", "TestCase 1521374");
    await allure.link("https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1546832", "TASK 1546832", "link");
    await allure.severity("normal");

    await allure.step(
      `1. Предусловие: Пользователь с правами редактирования и чтения паспортов продуктов и компонентов 
авторизован в сервисе. Открыт реестр продуктов, выбран продукт, выбрана версия продукта, открыт паспорт версии 
продукта на вкладке "Компонентный состав".`,
      async () => {
        await this.setupVersionOfProductComponentComposition();
      },
    );

    await allure.step(`2. Нажать на иконку в виде воронки.`, async () => {
      await this.productVersionInformationPage.clickOnFunnelIcon();
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.TECHNICAL_RADAR_AREA);
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.SECURITY_FUNCTION);
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.ATTACK_SURFACE);
      await this.productVersionInformationPage.checkResetFiltersButton();
    });

    await allure.step(`3. Нажать Х (закрыть).`, async () => {
      await this.productInformationPage.clickOnCloseFilterBlockIcon();
      await this.productInformationPage.checkResetFiltersButton(false);
    });
  }

  /** Паспорт версии продукта, вкладка "Компонентный состав", сброс значений фильтров, обновление страницы. */
  public async testComponentCompositionTabResettingFilterValuesRefreshPage(): Promise<void> {
    await allure.description(
      `Паспорт версии продукта, вкладка "Компонентный состав", сброс значений фильтров, обновление страницы.`,
    );
    await allure.suite(
      `Паспорт версии продукта, вкладка "Компонентный состав", сброс значений фильтров, обновление страницы.`,
    );
    await allure.allureId("1521389");
    await allure.tms("https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1521389", "TestCase 1521389");
    await allure.link("https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1546826", "TASK 1546826", "link");
    await allure.severity("normal");

    await allure.step(
      `1. Предусловие: Пользователь с правами редактирования и чтения паспортов продуктов и компонентов 
авторизован в сервисе. Открыт реестр продуктов, выбран продукт, версия продукта, открыт паспорт версии продукта на 
вкладке "Компонентный состав", открыт блок фильтра.`,
      async () => {
        await this.setupVersionOfProductComponentComposition();

        await this.productVersionInformationPage.clickOnFunnelIcon();
      },
    );

    await allure.step(`2. В нескольких фильтрах выбрать любые значения.`, async () => {
      await this.productVersionInformationPage.checkTextTotalComponentsWithAnyNumber();
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.TECHNICAL_RADAR_AREA);
      await this.productVersionInformationPage.clickOnComboBoxInFilter(UITextElements.TECHNICAL_RADAR_AREA);
      await this.productVersionInformationPage.clickOnElementInComboBoxInFilter(RadarAreaValues.RADAR_AREA_IS_UNKNOWN);
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.SECURITY_FUNCTION);
      await this.productVersionInformationPage.clickOnComboBoxInFilter(UITextElements.SECURITY_FUNCTION);
      await this.productVersionInformationPage.clickOnElementInComboBoxInFilter(UITextElements.YES);
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.ATTACK_SURFACE);
      await this.productVersionInformationPage.clickOnComboBoxInFilter(UITextElements.ATTACK_SURFACE);
      await this.productVersionInformationPage.clickOnElementInComboBoxInFilter(UITextElements.NOT_INCLUDED);
      await this.productVersionInformationPage.checkTextComponentsFoundWithAnyNumber();
    });

    await allure.step(`3. Нажать кнопку "Сбросить фильтр".`, async () => {
      await this.productVersionInformationPage.clickOnResetFiltersButton();
      await this.productVersionInformationPage.checkResetFiltersButton();
      await this.productVersionInformationPage.checkTextTotalComponentsWithAnyNumber();
    });

    await allure.step(`4. Повторить ш.2 и обновить страницу сервиса.`, async () => {
      await this.productVersionInformationPage.checkTextTotalComponentsWithAnyNumber();
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.TECHNICAL_RADAR_AREA);
      await this.productVersionInformationPage.clickOnComboBoxInFilter(UITextElements.TECHNICAL_RADAR_AREA);
      await this.productVersionInformationPage.clickOnElementInComboBoxInFilter(RadarAreaValues.RADAR_AREA_IS_UNKNOWN);
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.SECURITY_FUNCTION);
      await this.productVersionInformationPage.clickOnComboBoxInFilter(UITextElements.SECURITY_FUNCTION);
      await this.productVersionInformationPage.clickOnElementInComboBoxInFilter(UITextElements.YES);
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.ATTACK_SURFACE);
      await this.productVersionInformationPage.clickOnComboBoxInFilter(UITextElements.ATTACK_SURFACE);
      await this.productVersionInformationPage.clickOnElementInComboBoxInFilter(UITextElements.NOT_INCLUDED);
      await this.productVersionInformationPage.checkTextComponentsFoundWithAnyNumber();
      await this.productVersionInformationPage.refreshPage();
      await this.productVersionInformationPage.checkTextTotalComponentsWithAnyNumber();
      await this.productVersionInformationPage.checkResetFiltersButton(false);
    });
  }

  /** Паспорт версии продукта, вкладка "Компонентный состав", фильтр "Зона техрадара", отображение. */
  public async testComponentCompositionTabFilterTechnicalRadarAreaDisplay(): Promise<void> {
    await allure.description(
      `Паспорт версии продукта, вкладка "Компонентный состав", фильтр "Зона техрадара", отображение.`,
    );
    await allure.suite(`Паспорт версии продукта, вкладка "Компонентный состав", фильтр "Зона техрадара", отображение.`);
    await allure.allureId("1521375");
    await allure.tms("https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1521375", "TestCase 1521375");
    await allure.link("https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1548077", "TASK 1548077", "link");
    await allure.severity("normal");

    await allure.step(
      `1. Предусловие: Пользователь с правами редактирования и чтения паспортов продуктов и компонентов 
авторизован в сервисе. Открыт реестр продуктов, выбран продукт, выбрана версия продукта, открыт паспорт версии 
продукта на вкладке "Компонентный состав".`,
      async () => {
        await this.setupVersionOfProductComponentComposition();
      },
    );

    await allure.step(`2. Кликнуть в поле фильтра 'Зона техрадара'.`, async () => {
      await this.productVersionInformationPage.clickOnFunnelIcon();
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.TECHNICAL_RADAR_AREA);
      await this.productVersionInformationPage.clickOnComboBoxInFilter(UITextElements.TECHNICAL_RADAR_AREA);
      await this.productVersionInformationPage.clickOnElementInComboBoxInFilter(RadarAreaValues.AVOID);
      await this.productVersionInformationPage.clickOnElementInComboBoxInFilter(RadarAreaValues.RADAR_AREA_IS_UNKNOWN);
      await this.productVersionInformationPage.checkComboBoxListAndTextInFilter(
        UITextElements.TECHNICAL_RADAR_AREA + UITextElements.COLON_SPACE_TWO,
        Lists.COMBO_BOX_LIST_FILTER_TECHNICAL_RADAR_AREA,
      );
    });
  }

  /** Паспорт версии продукта, вкладка "Компонентный состав", фильтр "Функция безопасности", отображение. */
  public async testProductVersionPassportComponentCompositionTabFilterSecurityFunctionDisplay(): Promise<void> {
    await allure.description(
      `Паспорт версии продукта, вкладка "Компонентный состав", фильтр "Функция безопасности", отображение.`,
    );
    await allure.suite(
      `Паспорт версии продукта, вкладка "Компонентный состав", фильтр "Функция безопасности", отображение.`,
    );
    await allure.allureId("1521377");
    await allure.tms("https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1521377", "TestCase 1521377");
    await allure.link("https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1548080", "TASK 1548080", "link");
    await allure.severity("normal");

    await allure.step(
      `1. Предусловие: Пользователь с правами редактирования и чтения паспортов продуктов и компонентов 
авторизован в сервисе. Открыт реестр продуктов, выбран продукт, выбрана версия продукта, открыт паспорт версии 
продукта на вкладке "Компонентный состав".`,
      async () => {
        await this.setupVersionOfProductComponentComposition();
      },
    );

    await allure.step(`2. Кликнуть в поле фильтра 'Функция безопасности'.`, async () => {
      const listComboBoxElements: string[] = [
        UITextElements.NOT_SPECIFIED,
        UITextElements.YES,
        UITextElements.INDIRECTLY,
        UITextElements.NO,
      ];

      await this.productVersionInformationPage.clickOnFunnelIcon();
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.SECURITY_FUNCTION);
      await this.productVersionInformationPage.clickOnComboBoxInFilter(UITextElements.SECURITY_FUNCTION);
      await this.productVersionInformationPage.clickOnElementInComboBoxInFilter(UITextElements.YES);
      await this.productVersionInformationPage.clickOnElementInComboBoxInFilter(UITextElements.NO);
      await this.productVersionInformationPage.checkComboBoxListAndTextInFilter(
        UITextElements.SECURITY_FUNCTION + UITextElements.COLON_SPACE_TWO,
        listComboBoxElements,
      );
    });
  }

  /** Паспорт версии продукта, вкладка "Компонентный состав", фильтр "Поверхность атаки", отображение. */
  public async testProductVersionPassportComponentCompositionTabFilterAttackSurfaceDisplay(): Promise<void> {
    await allure.description(
      `Паспорт версии продукта, вкладка "Компонентный состав", фильтр "Поверхность атаки", отображение.`,
    );
    await allure.suite(
      `Паспорт версии продукта, вкладка "Компонентный состав", фильтр "Поверхность атаки", отображение.`,
    );
    await allure.allureId("1521380");
    await allure.tms("https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1521380", "TestCase 1521380");
    await allure.link("https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1548081", "TASK 1548081", "link");
    await allure.severity("normal");

    await allure.step(
      `1. Предусловие: Пользователь с правами редактирования и чтения паспортов продуктов и компонентов 
авторизован в сервисе. Открыт реестр продуктов, выбран продукт, выбрана версия продукта, открыт паспорт версии 
продукта на вкладке "Компонентный состав".`,
      async () => {
        await this.setupVersionOfProductComponentComposition();
      },
    );

    await allure.step(`2. Кликнуть в поле фильтра 'Поверхность атаки'.`, async () => {
      const listComboBoxElements: string[] = [
        UITextElements.NOT_SPECIFIED,
        UITextElements.NOT_INCLUDED,
        UITextElements.INDIRECTLY,
        UITextElements.ENTERS,
      ];

      await this.productVersionInformationPage.clickOnFunnelIcon();
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.ATTACK_SURFACE);
      await this.productVersionInformationPage.clickOnComboBoxInFilter(UITextElements.ATTACK_SURFACE);
      await this.productVersionInformationPage.clickOnElementInComboBoxInFilter(UITextElements.NOT_INCLUDED);
      await this.productVersionInformationPage.clickOnElementInComboBoxInFilter(UITextElements.ENTERS);
      await this.productVersionInformationPage.checkComboBoxListAndTextInFilter(
        UITextElements.ATTACK_SURFACE + UITextElements.COLON_SPACE_TWO,
        listComboBoxElements,
      );
    });
  }

  /** Фильтр "Компонентный состав", паспорт версии продукта, вкладка "Сборки". */
  public async testProductVersionPassportFilterComponentCompositionAssembliesTab(): Promise<void> {
    await allure.description(`Фильтр "Компонентный состав", паспорт версии продукта, вкладка "Сборки".`);
    await allure.suite(`Фильтр "Компонентный состав", паспорт версии продукта, вкладка "Сборки".`);
    await allure.allureId("1560298");
    await allure.tms("https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1560298", "TestCase 1560298");
    await allure.link("https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1562343", "TASK 1562343", "link");
    await allure.severity("critical");

    await allure.step(
      `1. Пользователь авторизован в сервисе АР, открыт паспорт версии продукта → вкладка "Сборки", открыт 
блок фильтра.`,
      async () => {
        await this.componentPage.clickOnLinkProducts();

        await this.productPage.clickOnLink(UITextElements.ALL_PRODUCTS);
        await this.productPage.clickOnLink(Products.COORDINATOR_HW_5);

        await this.productInformationPage.clickOnLink(UITextElements.VERSIONS_TAB);
        await this.productInformationPage.clickOnLink(Versions.VERSION_COORDINATOR_HW_5);

        await this.productVersionInformationPage.clickOnFunnelIcon();
        await this.productVersionInformationPage.checkResetFiltersButton();
      },
    );

    await allure.step(`2. Кликнуть по фильтру 'Компонентный состав'.`, async () => {
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.COMPONENT_COMPOSITION);
      await this.productVersionInformationPage.clickOnComboBoxInFilter(UITextElements.COMPONENT_COMPOSITION);
    });

    let value: string[] = ["5.4.0.2299", "Coordinator HWVA", "PDC"];

    await allure.step(`3. Выбрать значение 'Файлы обработаны'.`, async () => {
      const titles: string[] = [UITextElements.ASSEMBLY, "Дистрибутив", "Хранилище сборок"];

      await this.productVersionInformationPage.clickOnElementWithText(UITextElements.FILES_PROCESSED);
      await this.productVersionInformationPage.checkText({
        pageText: UITextElements.COMPONENT_COMPOSITION + UITextElements.COLON_SPACE + UITextElements.FILES_PROCESSED,
      });
      await this.productVersionInformationPage.checkTextAssembliesFoundWithAnyNumber();
      await this.productVersionInformationPage.checkTableHeadings(titles);
      await this.productVersionInformationPage.checkTableTextValues(value);
    });

    await allure.step(`4. Выбрать значение 'Ошибка обработки файлов'.`, async () => {
      await this.productVersionInformationPage.clickOnCrossIcon();
      await this.productVersionInformationPage.checkTextTotalAssembliesWithAnyNumber();
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.COMPONENT_COMPOSITION);
      await this.productVersionInformationPage.clickOnComboBoxInFilter(UITextElements.COMPONENT_COMPOSITION);
      await this.productVersionInformationPage.clickOnElementWithText(UITextElements.FILE_PROCESSING_ERROR);
      await this.productVersionInformationPage.checkText({
        pageText:
          UITextElements.COMPONENT_COMPOSITION + UITextElements.COLON_SPACE + UITextElements.FILE_PROCESSING_ERROR,
      });
      await this.productVersionInformationPage.checkTextAssembliesFoundWithAnyNumber();
      await this.productVersionInformationPage.checkText({ pageText: UITextElements.NOTHING_FOUND });
    });

    await allure.step(`5. Нажать Х.`, async () => {
      value = ["5.4.0.7008", "", ""];

      await this.productVersionInformationPage.clickOnCrossIcon();
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.COMPONENT_COMPOSITION);
      await this.productVersionInformationPage.checkTextTotalAssembliesWithAnyNumber();
      await this.productVersionInformationPage.checkTableTextValues(value);
    });
  }

  /** Паспорт версии продукта, вкладка "Компонентный состав", фильтр "Зона техрадара". */
  public async testProductVersionPassportComponentCompositionTabFilterTechnicalRadarArea(): Promise<void> {
    await allure.description(`Паспорт версии продукта, вкладка "Компонентный состав", фильтр "Зона техрадара".`);
    await allure.suite(`Паспорт версии продукта, вкладка "Компонентный состав", фильтр "Зона техрадара".`);
    await allure.allureId("1565414");
    await allure.tms("https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1565414", "TestCase 1565414");
    await allure.link("https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1572645", "TASK 1572645", "link");
    await allure.severity("normal");

    await allure.step(
      `1. Предусловие: Пользователь с правами редактирования и чтения паспортов продуктов и компонентов 
авторизован в сервисе. Открыт реестр продуктов, выбран продукт, выбрана версия продукта, открыт паспорт версии продукта 
на вкладке "Компонентный состав"`,
      async () => {
        await this.setupVersionOfProductComponentComposition();

        await this.productVersionInformationPage.clickOnFunnelIcon();
        await this.productVersionInformationPage.checkTableHeadings(Lists.TITLES_TABLE_COMPONENT_COMPOSITION);
        await this.productVersionInformationPage.checkTableTextValues(this.FIRST_STRING_VALUES_WITHOUT_FILTERS);
      },
    );

    await allure.step(`2. Кликнуть в поле фильтра 'Зона техрадара'.`, async () => {
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.TECHNICAL_RADAR_AREA);
      await this.productVersionInformationPage.clickOnComboBoxInFilter(UITextElements.TECHNICAL_RADAR_AREA);
    });

    await allure.step(`3. В фильтре 'Зона техрадара' выбрать одно любое значение.`, async () => {
      const values: string[] = [
        " ",
        Components.BASH,
        RadarAreaValues.RECOMMENDED,
        Packages.PACKAGE_BASH,
        UITextElements.NOT_SPECIFIED,
        "",
        UITextElements.NOT_SPECIFIED,
        "",
      ];

      await this.productVersionInformationPage.checkTextTotalComponentsWithAnyNumber();
      await this.productVersionInformationPage.clickOnElementInComboBoxInFilter(RadarAreaValues.RECOMMENDED);
      await this.productVersionInformationPage.checkCheckboxWithTextInComboBoxInFilter(RadarAreaValues.RECOMMENDED);
      await this.productVersionInformationPage.checkTextComponentsFoundWithAnyNumber();
      await this.productVersionInformationPage.checkTableTextValues(values);
    });

    let tempTextComponentsFound: string = await this.productInformationPage.getTextComponentsFoundWithAnyNumber();

    await allure.step(`4. В фильтре 'Зона техрадара' выбрать еще одно любое значение.`, async () => {
      await this.productVersionInformationPage.clickOnElementInComboBoxInFilter(RadarAreaValues.PILOTED_BY);
      await this.productVersionInformationPage.checkCheckboxWithTextInComboBoxInFilter(RadarAreaValues.PILOTED_BY);
      await this.productVersionInformationPage.checkText({
        pageText: tempTextComponentsFound,
        visible: false,
      });
    });

    await allure.step(`5. Закрыть выпадающий список.`, async () => {
      await this.productVersionInformationPage.checkComboBoxListAndTextInFilter(
        UITextElements.TECHNICAL_RADAR_AREA + UITextElements.COLON_SPACE_TWO,
        Lists.COMBO_BOX_LIST_FILTER_TECHNICAL_RADAR_AREA,
      );
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.SECURITY_FUNCTION);
      await this.productVersionInformationPage.clickOnComboBoxInFilter(UITextElements.SECURITY_FUNCTION);
    });

    await allure.step(`6. Открыть выпадающий список, проверить отображение выбранных значений.`, async () => {
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.TECHNICAL_RADAR_AREA);
      await this.productVersionInformationPage.clickOnComboBoxInFilter(UITextElements.TECHNICAL_RADAR_AREA);
      await this.productVersionInformationPage.checkCheckboxWithTextInComboBoxInFilter(RadarAreaValues.RECOMMENDED);
      await this.productVersionInformationPage.checkCheckboxWithTextInComboBoxInFilter(RadarAreaValues.PILOTED_BY);
      await this.productVersionInformationPage.checkComboBoxListAndTextInFilter(
        UITextElements.TECHNICAL_RADAR_AREA + UITextElements.COLON_SPACE_TWO,
        Lists.COMBO_BOX_LIST_FILTER_TECHNICAL_RADAR_AREA,
      );
    });

    await allure.step(`7. Выбрать все значения в фильтре.`, async () => {
      await this.productVersionInformationPage.clickOnElementInComboBoxInFilter(RadarAreaValues.INTERESTED_IN);
      await this.productVersionInformationPage.clickOnElementInComboBoxInFilter(RadarAreaValues.AVOID);
      await this.productVersionInformationPage.clickOnElementInComboBoxInFilter(RadarAreaValues.RADAR_AREA_IS_UNKNOWN);
      await this.productVersionInformationPage.checkTableTextValues(this.FIRST_STRING_VALUES_WITHOUT_FILTERS);
    });

    await allure.step(`8. Нажать 'Сбросить фильтр'.`, async () => {
      tempTextComponentsFound = await this.productInformationPage.getTextComponentsFoundWithAnyNumber();

      const componentCountFirstSymbol: number = 7;
      const componentCountLastSymbol: number = -11;

      await this.productVersionInformationPage.clickOnResetFiltersButton();
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.TECHNICAL_RADAR_AREA);
      await this.productVersionInformationPage.checkTableTextValues(this.FIRST_STRING_VALUES_WITHOUT_FILTERS);
      await this.productVersionInformationPage.checkTextTotalComponentsWithAnyNumber();
      await this.productVersionInformationPage.checkText({
        pageText: tempTextComponentsFound.substring(componentCountFirstSymbol, componentCountLastSymbol),
        exact: false,
      });
    });
  }

  /** Паспорт версии продукта, вкладка "Компонентный состав", фильтр "Поверхность атаки". */
  public async testProductVersionPassportComponentCompositionTabFilterAttackSurface(): Promise<void> {
    await allure.description(`Паспорт версии продукта, вкладка "Компонентный состав", фильтр "Поверхность атаки".`);
    await allure.suite(`Паспорт версии продукта, вкладка "Компонентный состав", фильтр "Поверхность атаки".`);
    await allure.allureId("1565416");
    await allure.tms("https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1565416", "TestCase 1565416");
    await allure.link("https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1576542", "TASK 1576542", "link");
    await allure.severity("normal");

    await allure.step(
      `1. Предусловие: Пользователь с правами редактирования и чтения паспортов продуктов и компонентов 
авторизован в сервисе. Открыт реестр продуктов, выбран продукт, выбрана версия продукта, открыт паспорт версии продукта 
на вкладке "Компонентный состав".`,
      async () => {
        await this.setupVersionOfProductComponentComposition();
      },
    );

    await allure.step(`2. Кликнуть в поле фильтра 'Поверхность атаки'.`, async () => {
      await this.productVersionInformationPage.clickOnFunnelIcon();
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.ATTACK_SURFACE);
      await this.productVersionInformationPage.clickOnComboBoxInFilter(UITextElements.ATTACK_SURFACE);
    });

    await allure.step(`3. В фильтре 'Поверхность атаки' выбрать значение 'Не указана'.`, async () => {
      await this.productVersionInformationPage.checkTextTotalComponentsWithAnyNumber();
      await this.productVersionInformationPage.clickOnElementWithText(UITextElements.NOT_SPECIFIED, 1);
      await this.productVersionInformationPage.checkCheckboxNotSpecified();
      await this.productVersionInformationPage.checkTextComponentsFoundWithAnyNumber();
    });

    await allure.step(`4. Нажать 'Сбросить фильтр'.`, async () => {
      await this.productVersionInformationPage.clickOnResetFiltersButton();
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.ATTACK_SURFACE);
      await this.productVersionInformationPage.checkTextTotalComponentsWithAnyNumber();
    });

    await allure.step(
      `5 и 6. Повторить шаги тест кейса для выбора следующих значений в фильтре 'Поверхность атаки'; 
Не указана + одно из значений: Входит/Косвенно/Не входит;`,
      async () => {
        const listComboBoxElements: string[] = [
          UITextElements.NOT_SPECIFIED,
          UITextElements.NOT_INCLUDED,
          UITextElements.INDIRECTLY,
          UITextElements.ENTERS,
        ];

        await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.ATTACK_SURFACE);
        await this.productVersionInformationPage.clickOnComboBoxInFilter(UITextElements.ATTACK_SURFACE);
        await this.productVersionInformationPage.clickOnElementWithText(UITextElements.NOT_SPECIFIED, 1);
        await this.productVersionInformationPage.checkCheckboxNotSpecified();
        await this.productVersionInformationPage.clickOnElementWithText(UITextElements.NOT_INCLUDED);
        await this.productVersionInformationPage.checkCheckboxWithTextInComboBoxInFilter(UITextElements.NOT_INCLUDED);
        await this.productVersionInformationPage.checkComboBoxListAndTextInFilter(
          UITextElements.ATTACK_SURFACE + UITextElements.COLON_SPACE_TWO,
          listComboBoxElements,
        );
        await this.productVersionInformationPage.checkTextComponentsFoundWithAnyNumber();
      },
    );

    let firstStringValues: string[] = [
      " ",
      "libcrypt1",
      RadarAreaValues.RADAR_AREA_IS_UNKNOWN,
      "1:4.4.18-4",
      UITextElements.NO,
      "",
      UITextElements.ENTERS,
      "",
    ];

    await allure.step(`7. Значение 'Входит'.`, async () => {
      await this.productVersionInformationPage.clickOnResetFiltersButton();
      await this.productVersionInformationPage.checkTextTotalComponentsWithAnyNumber();
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.ATTACK_SURFACE);
      await this.productVersionInformationPage.clickOnComboBoxInFilter(UITextElements.ATTACK_SURFACE);
      await this.productVersionInformationPage.clickOnElementWithText(UITextElements.ENTERS);
      await this.productVersionInformationPage.checkTextComponentsFoundWithAnyNumber();
      await this.productVersionInformationPage.checkTableHeadings(Lists.TITLES_TABLE_COMPONENT_COMPOSITION);
      await this.productVersionInformationPage.checkTableTextValues(firstStringValues);
    });

    await allure.step(`8. Значение 'Не входит'.`, async () => {
      await this.productVersionInformationPage.clickOnResetFiltersButton();
      await this.productVersionInformationPage.checkTextTotalComponentsWithAnyNumber();
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.ATTACK_SURFACE);
      await this.productVersionInformationPage.clickOnComboBoxInFilter(UITextElements.ATTACK_SURFACE);
      await this.productVersionInformationPage.clickOnElementWithText(UITextElements.NOT_INCLUDED);
      await this.productVersionInformationPage.checkTextComponentsFoundWithAnyNumber();
      await this.productVersionInformationPage.checkTableTextValues(this.FIRST_STRING_VALUES);
    });

    await allure.step(`9. Значение 'Косвенно'.`, async () => {
      firstStringValues = [
        " ",
        "libgcc-s1",
        RadarAreaValues.RADAR_AREA_IS_UNKNOWN,
        "10.2.1-6",
        UITextElements.NOT_SPECIFIED,
        "",
        UITextElements.INDIRECTLY,
        "",
      ];

      await this.productVersionInformationPage.clickOnResetFiltersButton();
      await this.productVersionInformationPage.checkTextTotalComponentsWithAnyNumber();
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.ATTACK_SURFACE);
      await this.productVersionInformationPage.clickOnComboBoxInFilter(UITextElements.ATTACK_SURFACE);
      await this.productVersionInformationPage.clickOnElementWithText(UITextElements.INDIRECTLY, 1);
      await this.productVersionInformationPage.checkTextComponentsFoundWithAnyNumber();
      await this.productVersionInformationPage.checkTableTextValues(firstStringValues);
    });

    await allure.step(`10. 'Не указана' + 'Не входит' + 'Косвенно' + 'Входит'.`, async () => {
      const componentCountFirstSymbol: number = 7;
      const componentCountLastSymbol: number = -11;

      await this.productVersionInformationPage.clickOnResetFiltersButton();
      await this.productVersionInformationPage.checkTextTotalComponentsWithAnyNumber();
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.ATTACK_SURFACE);
      await this.productVersionInformationPage.clickOnComboBoxInFilter(UITextElements.ATTACK_SURFACE);
      await this.productVersionInformationPage.clickOnElementWithText(UITextElements.INDIRECTLY, 1);
      await this.productVersionInformationPage.clickOnElementWithText(UITextElements.NOT_SPECIFIED, 1);
      await this.productVersionInformationPage.clickOnElementWithText(UITextElements.NOT_INCLUDED);
      await this.productVersionInformationPage.clickOnElementWithText(UITextElements.ENTERS);
      await this.productVersionInformationPage.checkTextComponentsFoundWithAnyNumber();
      await this.productVersionInformationPage.checkTableTextValues(this.FIRST_STRING_VALUES_WITHOUT_FILTERS);

      const tempTextComponentsFound: string =
        await this.productVersionInformationPage.getTextComponentsFoundWithAnyNumber();

      await this.productVersionInformationPage.clickOnResetFiltersButton();
      await this.productVersionInformationPage.checkTextTotalComponentsWithAnyNumber();
      await this.productVersionInformationPage.checkText({
        pageText: tempTextComponentsFound.substring(componentCountFirstSymbol, componentCountLastSymbol),
        exact: false,
      });
    });
  }

  /** Паспорт версии продукта, вкладка "Компонентный состав", фильтр "Функция безопасности". */
  public async testProductVersionPassportComponentCompositionTabFilterSecurityFunction(): Promise<void> {
    await allure.description(`Паспорт версии продукта, вкладка "Компонентный состав", фильтр "Функция безопасности".`);
    await allure.suite(`Паспорт версии продукта, вкладка "Компонентный состав", фильтр "Функция безопасности".`);
    await allure.allureId("1565415");
    await allure.tms("https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1565415", "TestCase 1565415");
    await allure.link("https://tfs.example.ru/tfs/exampletc1/DEP_PMO/_workitems/edit/1576539", "TASK 1576539", "link");
    await allure.severity("normal");

    await allure.step(
      `1. Предусловие: Пользователь с правами редактирования и чтения паспортов продуктов и компонентов 
авторизован  в сервисе. Открыт реестр продуктов, выбран продукт, выбрана версия продукта, открыт паспорт версии 
продукта на вкладке "Компонентный состав".`,
      async () => {
        await this.setupVersionOfProductComponentComposition();
      },
    );

    await allure.step(`2. Кликнуть в поле фильтра 'Функция безопасности'.`, async () => {
      await this.productVersionInformationPage.clickOnFunnelIcon();
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.SECURITY_FUNCTION);
      await this.productVersionInformationPage.clickOnComboBoxInFilter(UITextElements.SECURITY_FUNCTION);
    });

    await allure.step(`3. В фильтре 'Функция безопасности' выбрать значение 'Не указана'.`, async () => {
      await this.productVersionInformationPage.checkTextTotalComponentsWithAnyNumber();
      await this.productVersionInformationPage.clickOnElementWithText(UITextElements.NOT_SPECIFIED);
      await this.productVersionInformationPage.checkTextComponentsFoundWithAnyNumber();
    });

    await allure.step(`4. Нажать 'Сбросить фильтр'.`, async () => {
      await this.productVersionInformationPage.clickOnResetFiltersButton();
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.SECURITY_FUNCTION);
      await this.productVersionInformationPage.checkTextTotalComponentsWithAnyNumber();
    });

    await allure.step(
      `5 и 6. Повторить шаги тест кейса для выбора следующих значений в фильтре 'Функция безопасности'; 
'Не указана' + одно из значений: Да/Косвенно/Нет;`,
      async () => {
        const listComboBoxElements: string[] = [
          UITextElements.NOT_SPECIFIED,
          UITextElements.YES,
          UITextElements.INDIRECTLY,
          UITextElements.NO,
        ];

        await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.SECURITY_FUNCTION);
        await this.productVersionInformationPage.clickOnComboBoxInFilter(UITextElements.SECURITY_FUNCTION);
        await this.productVersionInformationPage.clickOnElementWithText(UITextElements.NOT_SPECIFIED);
        await this.productVersionInformationPage.clickOnElementWithText(UITextElements.YES);
        await this.productVersionInformationPage.checkComboBoxListAndTextInFilter(
          UITextElements.SECURITY_FUNCTION + UITextElements.COLON_SPACE_TWO,
          listComboBoxElements,
        );
        await this.productVersionInformationPage.checkTextComponentsFoundWithAnyNumber();
      },
    );

    let firstStringValues: string[] = [
      " ",
      "libxtables12",
      RadarAreaValues.RADAR_AREA_IS_UNKNOWN,
      "1.8.7-1",
      UITextElements.YES,
      "",
      UITextElements.NOT_SPECIFIED,
      "",
    ];

    await allure.step(`7. Значение 'Да'.`, async () => {
      await this.productVersionInformationPage.clickOnResetFiltersButton();
      await this.productVersionInformationPage.checkTextTotalComponentsWithAnyNumber();
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.SECURITY_FUNCTION);
      await this.productVersionInformationPage.clickOnComboBoxInFilter(UITextElements.SECURITY_FUNCTION);
      await this.productVersionInformationPage.clickOnElementWithText(UITextElements.YES);
      await this.productVersionInformationPage.checkCheckboxWithTextInComboBoxInFilter(UITextElements.YES);
      await this.productVersionInformationPage.checkTextComponentsFoundWithAnyNumber();
      await this.productVersionInformationPage.checkTableHeadings(Lists.TITLES_TABLE_COMPONENT_COMPOSITION);
      await this.productVersionInformationPage.checkTableTextValues(firstStringValues);
    });

    await allure.step(`8. Значение 'Нет'.`, async () => {
      await this.productVersionInformationPage.clickOnResetFiltersButton();
      await this.productVersionInformationPage.checkTextTotalComponentsWithAnyNumber();
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.SECURITY_FUNCTION);
      await this.productVersionInformationPage.clickOnComboBoxInFilter(UITextElements.SECURITY_FUNCTION);
      await this.productVersionInformationPage.clickOnElementWithText(UITextElements.NO);
      await this.productVersionInformationPage.checkCheckboxWithTextInComboBoxInFilter(UITextElements.NO);
      await this.productVersionInformationPage.checkTextComponentsFoundWithAnyNumber();
      await this.productVersionInformationPage.checkTableTextValues(this.FIRST_STRING_VALUES);
      await this.productVersionInformationPage.clickOnResetFiltersButton();
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.SECURITY_FUNCTION);
      await this.productVersionInformationPage.clickOnComboBoxInFilter(UITextElements.SECURITY_FUNCTION);
      await this.productVersionInformationPage.clickOnElementWithText(UITextElements.NO);
      await this.productVersionInformationPage.checkCheckboxWithTextInComboBoxInFilter(UITextElements.NO);
      await this.productVersionInformationPage.clickOnElementWithText(UITextElements.YES);
      await this.productVersionInformationPage.checkCheckboxWithTextInComboBoxInFilter(UITextElements.YES);
    });

    await allure.step(`9. Значение 'Косвенно'.`, async () => {
      firstStringValues = [
        " ",
        "libtinfo6",
        RadarAreaValues.RADAR_AREA_IS_UNKNOWN,
        "6.2+20201114-2+deb11u1",
        UITextElements.INDIRECTLY,
        "",
        UITextElements.NOT_SPECIFIED,
        "",
      ];

      await this.productVersionInformationPage.clickOnResetFiltersButton();
      await this.productVersionInformationPage.checkTextTotalComponentsWithAnyNumber();
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.SECURITY_FUNCTION);
      await this.productVersionInformationPage.clickOnComboBoxInFilter(UITextElements.SECURITY_FUNCTION);
      await this.productVersionInformationPage.clickOnElementWithText(UITextElements.INDIRECTLY);
      await this.productVersionInformationPage.checkTextComponentsFoundWithAnyNumber();
      await this.productVersionInformationPage.checkTableTextValues(firstStringValues);
    });

    await allure.step(`10. 'Не указана' + 'Да' + 'Косвенно' + 'Нет'.`, async () => {
      const componentCountFirstSymbol: number = 7;
      const componentCountLastSymbol: number = -11;

      await this.productVersionInformationPage.clickOnResetFiltersButton();
      await this.productVersionInformationPage.checkTextTotalComponentsWithAnyNumber();
      await this.productVersionInformationPage.checkComboBoxInFilter(UITextElements.SECURITY_FUNCTION);
      await this.productVersionInformationPage.clickOnComboBoxInFilter(UITextElements.SECURITY_FUNCTION);
      await this.productVersionInformationPage.clickOnElementWithText(UITextElements.INDIRECTLY);
      await this.productVersionInformationPage.clickOnElementWithText(UITextElements.NOT_SPECIFIED);
      await this.productVersionInformationPage.clickOnElementWithText(UITextElements.NO);
      await this.productVersionInformationPage.clickOnElementWithText(UITextElements.YES);
      await this.productVersionInformationPage.checkTextComponentsFoundWithAnyNumber();
      await this.productVersionInformationPage.checkTableTextValues(this.FIRST_STRING_VALUES_WITHOUT_FILTERS);

      const tempTextComponentsFound: string =
        await this.productVersionInformationPage.getTextComponentsFoundWithAnyNumber();

      await this.productVersionInformationPage.clickOnResetFiltersButton();
      await this.productVersionInformationPage.checkTextTotalComponentsWithAnyNumber();
      await this.productVersionInformationPage.checkText({
        pageText: tempTextComponentsFound.substring(componentCountFirstSymbol, componentCountLastSymbol),
        exact: false,
      });
    });
  }
}
